"""Serve the House 3D panel and its active model."""

from dataclasses import dataclass
import logging
from pathlib import Path

from aiohttp import web
from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import HomeAssistantView, StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ConfigEntryError
from homeassistant.helpers import config_validation as cv

from .const import ASSETS_URL, DEMO, DOMAIN, PACKAGE_ROOT, RENDERER_FEATURES, STATIC_URL
from .model import ASSET_NAME, DIGEST, read_json

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)
_LOGGER = logging.getLogger(__name__)
DEMO_SOURCE = "Pocket House.sh3d"


@dataclass(frozen=True)
class ActiveModel:
    model_id: str
    root: Path


def model_store(hass: HomeAssistant) -> Path:
    """Keep uploaded models outside the replaceable integration directory."""
    return Path(hass.config.path(DOMAIN, "models"))


def model_root(hass: HomeAssistant, model_id: str) -> Path:
    """Return the selected model directory."""
    if model_id == DEMO:
        return PACKAGE_ROOT / "demo"
    if not DIGEST.fullmatch(model_id):
        raise ConfigEntryError("Invalid House 3D model ID")
    return model_store(hass) / model_id


def active_id(entry: ConfigEntry) -> str:
    """Options override the first model selection."""
    return entry.options.get("model_id", entry.data["model_id"])


def load_settings(path, model):
    """Load model metadata and optional installation overrides."""
    read_json(model / "bindings.json")
    try:
        settings = read_json(path)
    except FileNotFoundError:
        return {}
    except (OSError, ValueError) as error:
        _LOGGER.warning("Could not read House 3D rendering settings: %s", error)
        return {}
    return {key: value for key, value in settings.items()
                      if key in RENDERER_FEATURES and isinstance(value, bool)}


class ModelAssetsView(HomeAssistantView):
    """Serve packed model files to authenticated Home Assistant users."""

    url = f"{ASSETS_URL}/{{model_id}}/{{filename}}"
    name = "api:house_3d:assets"
    requires_auth = True

    def __init__(self, hass):
        self.hass = hass

    async def get(self, request, model_id, filename):
        """Serve only known asset types for the active model."""
        source_download = model_id == DEMO and filename == DEMO_SOURCE
        active = self.hass.data.get(DOMAIN)
        if source_download:
            path = PACKAGE_ROOT / "demo" / DEMO_SOURCE
        elif active and model_id == active.model_id and ASSET_NAME.fullmatch(filename):
            path = active.root / filename
        else:
            raise web.HTTPNotFound
        if not await self.hass.async_add_executor_job(path.is_file):
            raise web.HTTPNotFound
        headers = {"Cache-Control": "private, no-cache", "X-Content-Type-Options": "nosniff"}
        if source_download:
            headers["Content-Disposition"] = f'attachment; filename="{DEMO_SOURCE}"'
        return web.FileResponse(path, headers=headers)


async def async_setup(hass: HomeAssistant, config) -> bool:
    """Register the public renderer and the authenticated model endpoint."""
    await hass.http.async_register_static_paths([
        StaticPathConfig(STATIC_URL, str(PACKAGE_ROOT / "frontend"), cache_headers=False),
    ])
    hass.http.register_view(ModelAssetsView(hass))
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Load the active model and add the sidebar panel."""
    model_id = active_id(entry)
    root = model_root(hass, model_id)
    settings_path = Path(hass.config.path(DOMAIN, "rendering.json"))
    try:
        renderer = await hass.async_add_executor_job(load_settings, settings_path, root)
    except (OSError, ValueError) as error:
        raise ConfigEntryError("Could not read the selected House 3D model") from error
    await panel_custom.async_register_panel(
        hass, frontend_url_path="house-3d", webcomponent_name="house-3d-panel",
        module_url=f"{STATIC_URL}/house-3d-panel.js",
        sidebar_title="House 3D", sidebar_icon="mdi:home-floor-0",
        config={"assets_url": f"{ASSETS_URL}/{model_id}/", "demo": model_id == DEMO,
                "renderer": renderer, "light_entities": entry.options.get("light_entities", {})},
    )
    hass.data[DOMAIN] = ActiveModel(model_id, root)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload the sidebar panel."""
    frontend.async_remove_panel(hass, "house-3d")
    hass.data.pop(DOMAIN, None)
    return True
