"""Constants for House 3D."""

from pathlib import Path

DOMAIN = "house_3d"
PACKAGE_ROOT = Path(__file__).parent
DEMO = "demo"
STATIC_URL = "/house_3d_static"
ASSETS_URL = "/api/house_3d/assets"
RENDERER_FEATURES = frozenset({
    "progressiveCamera", "showCeilingUndersides", "roomLocalUpdates",
    "guidedSkylight", "cachedSkylight",
})
