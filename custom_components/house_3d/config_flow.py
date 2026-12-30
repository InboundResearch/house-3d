"""Set up a demo or an uploaded model and link modeled lights to entities."""

import logging

import voluptuous as vol
from homeassistant.components.file_upload import process_uploaded_file
from homeassistant.config_entries import ConfigFlow, OptionsFlowWithReload
from homeassistant.core import callback
from homeassistant.helpers.selector import (
    EntitySelector, EntitySelectorConfig, FileSelector, FileSelectorConfig,
    SelectOptionDict, SelectSelector, SelectSelectorConfig,
)

from . import active_id, model_root, model_store, store_lock
from .const import DEMO, DOMAIN
from .model import install_bundle, read_json

_LOGGER = logging.getLogger(__name__)
UPLOAD_SCHEMA = vol.Schema({vol.Required("bundle"): FileSelector(FileSelectorConfig(accept=".zip"))})


def install_upload(hass, file_id):
    """Consume a Home Assistant upload on its executor."""
    with process_uploaded_file(hass, file_id) as file:
        return install_bundle(file, model_store(hass))


async def async_install_upload(hass, file_id):
    """Wait for any previous cleanup before consuming the bundle."""
    async with store_lock(hass):
        return await hass.async_add_executor_job(install_upload, hass, file_id)


class House3DConfigFlow(ConfigFlow, domain=DOMAIN):
    """Choose the demo or upload a previously prepared model."""

    VERSION = 1

    async def async_step_user(self, user_input=None):
        await self.async_set_unique_id(DOMAIN)
        self._abort_if_unique_id_configured()
        return self.async_show_menu(step_id="user", menu_options=["demo", "upload"])

    async def async_step_demo(self, user_input=None):
        return self.async_create_entry(title="House 3D", data={"model_id": DEMO})

    async def async_step_upload(self, user_input=None):
        errors = {}
        if user_input is not None:
            try:
                model_id, bindings = await async_install_upload(self.hass, user_input["bundle"])
            except (OSError, ValueError) as error:
                _LOGGER.debug("Rejected House 3D upload: %s", error)
                errors["bundle"] = "invalid_bundle"
            else:
                return self.async_create_entry(title=bindings["title"], data={"model_id": model_id})
        return self.async_show_form(step_id="upload", data_schema=UPLOAD_SCHEMA, errors=errors)

    @staticmethod
    @callback
    def async_get_options_flow(config_entry):
        return House3DOptionsFlow()


class House3DOptionsFlow(OptionsFlowWithReload):
    """Replace the model or link one modeled light at a time."""

    async def async_step_init(self, user_input=None):
        return self.async_show_menu(step_id="init", menu_options=["upload", "light", "demo"])

    async def async_step_demo(self, user_input=None):
        if user_input is not None:
            return self.async_create_entry(data={"model_id": DEMO})
        return self.async_show_form(step_id="demo", data_schema=vol.Schema({}))

    async def async_step_upload(self, user_input=None):
        errors = {}
        if user_input is not None:
            try:
                model_id, _ = await async_install_upload(self.hass, user_input["bundle"])
            except (OSError, ValueError) as error:
                _LOGGER.debug("Rejected House 3D upload: %s", error)
                errors["bundle"] = "invalid_bundle"
            else:
                options = dict(self.config_entry.options) if model_id == active_id(self.config_entry) else {}
                return self.async_create_entry(data={**options, "model_id": model_id})
        return self.async_show_form(step_id="upload", data_schema=UPLOAD_SCHEMA, errors=errors)

    async def async_step_light(self, user_input=None):
        model_id = active_id(self.config_entry)
        root = model_root(self.hass, model_id)
        bindings = await self.hass.async_add_executor_job(read_json, root / "bindings.json")
        lights = [SelectOptionDict(value=light["entity_id"], label=light.get("label") or light["entity_id"])
                  for light in bindings["lights"]]
        if not lights:
            return self.async_abort(reason="no_lights")
        if user_input is not None:
            self.light = user_input["modeled_light"]
            return await self.async_step_link()
        return self.async_show_form(step_id="light", data_schema=vol.Schema({
            vol.Required("modeled_light"): SelectSelector(SelectSelectorConfig(options=lights)),
        }))

    async def async_step_link(self, user_input=None):
        options = dict(self.config_entry.options)
        entities = dict(options.get("light_entities", {}))
        if user_input is not None:
            if entity := user_input.get("entity"):
                entities[self.light] = entity
            else:
                entities.pop(self.light, None)
            return self.async_create_entry(data={**options, "light_entities": entities})
        schema = vol.Schema({vol.Optional("entity"): EntitySelector(EntitySelectorConfig(domain=["light", "switch"]))})
        return self.async_show_form(step_id="link", data_schema=self.add_suggested_values_to_schema(
            schema, {"entity": entities[self.light]} if self.light in entities else {}
        ))
