# House 3D releases

## 0.1.2

The floor slider keeps each selected floor at the same viewing height.
Changing floors cancels pending camera refinement. The renderer also handles
overhead details, draws lighting updates offscreen and rechecks a failed GPU
wait once within its original deadline.

Keep a copy of your model ZIP. Once a different model loads, including
Pocket House, unused uploads are removed from Home Assistant storage.
Removing the integration also removes unused uploads. Restarting or
upgrading Home Assistant preserves your model and light links.

On Home Assistant 2026.11.0 and 2026.12.2, the Marketplace ZIP extractor
installed the release archive on a clean instance and over 0.1.1. The clean
install registered the Pocket House panel. The upgrade preserved an imported
model, light link and rendering preferences. Tests also covered identical
and invalid uploads, a failed panel registration followed by a successful
retry, switching to Pocket House, reloading and removing the integration.

## 0.1.1

Pocket House can follow Home Assistant lights and switches. Link any of
the three fixtures in **Configure → Link a modeled light**. Unlinked fixtures
keep their original lighting. The [sample configuration](examples/pocket-house.yaml)
includes a virtual pendant for testing in a fresh Home Assistant instance.

## 0.1.0

The first regular release ships the renderer and Pocket House demo tested in
0.1.0b5. House 3D is available on Home Assistant 2026.11.0 and later.
Existing beta installations keep their selected model, light links, and renderer
preferences when they update.

## 0.1.0b5 release notes

Explore Pocket House at dusk in Home Assistant. The editable two-room Sweet
Home 3D demo includes textured brick, a lawn and sidewalk, and three warm
fixtures that light the furnished interior and front walk. The demo comes
ready to open in the House 3D sidebar.

To bring your own `.sh3d` project, preview it with the local importer, download
the model bundle, and upload it in Home Assistant. You can then link modeled
fixtures to Home Assistant lights and switches. Existing beta installations
keep their selected model, light links, and renderer preferences on upgrade.

Enable **Raster preview** in View options to use raster rendering while moving
the camera. Ray tracing resumes after the move. The View options retain
**Active tiles** and **Sample count** as render indicators.

House 3D is free under the MIT license. The demo includes separately credited
[CC0 materials and furniture](../tools/demo-assets/ASSET-LICENSES.txt).

## Release files

Run `npm run build:marketplace` to build the integration and generate
`dist/<version>/house_3d.zip` and `dist/<version>/house_3d.zip.sha256`.
The Marketplace extracts the ZIP into `custom_components/house_3d/`.
Use the version in the integration manifest as the release tag and attach
`house_3d.zip` with that exact filename.

## 0.1.0b5 verification

- Clean installs on Home Assistant 2026.11.0 and 2026.12.2 loaded the
  Pocket House demo and served every model asset with a matching checksum.
  Model downloads required authentication.
- Home Assistant's Marketplace ZIP installer extracted the exact archive on
  both versions. Every extracted file matched the corresponding ZIP member.
- Upgrades from 0.1.0b4 on Home Assistant 2026.12.2 preserved both the demo
  setup and an imported model, including its light link and renderer settings.

## 0.1.0b3 verification

Clean installs on Home Assistant 2026.11.0 and 2026.12.2 opened the
Pocket House sidebar and served the authenticated demo assets with matching
checksums. Upgrades from 0.1.0b2 kept the demo selection and preserved the
imported model, linked light, and renderer preferences.

## 0.1.0b2 verification

| Case | Result |
| --- | --- |
| Clean installs from the beta ZIP on HA 2026.11.0 and 2026.12.2 | Setup registered the sidebar and served the updated demo with three lights, 14 texture layers, and matching asset checksums. The demo model endpoints required authentication. |
| Marketplace ZIP extractor on both HA versions | Home Assistant's installer extracted the exact release asset from locally supplied download bytes. All extracted files matched the archive. |
| Upgrade from 0.1.0b1 with Pocket House selected | The existing config entry and sidebar opened the new demo in dusk mode. |
| Upgrade from 0.1.0b1 with an imported model | The model and bindings hashes, config entry, linked fixture, and renderer override persisted. The sidebar rendered the imported model with the link active. |
| First-run import of the updated demo | The local importer generated a model bundle that HA 2026.11.0 accepted with all 14 texture layers. |
| Desktop browser on HA 2026.12.2 | Ray-traced dusk opened on clean and upgraded demo setups. Floor plan and raster views also loaded. |
| Repository tests and Hassfest | 131 tests passed across JavaScript, Python, and first-run integration suites. Hassfest reported one valid integration. |

## GitHub and Marketplace

The public repository has the listing description, topics, and issue tracker.
The integration includes a catalog manifest, brand icon, translations, and
README previews. [HACS and Hassfest passed on the 0.1.0b5 renderer revision](https://github.com/InboundResearch/house-3d/actions/runs/49619596471).

House 3D is [included in the default catalog](https://github.com/hacs/default/pull/16494).
Search for **House 3D** in Marketplace. To try beta versions, choose
**Include pre-releases** from the repository menu.
[Home Assistant Marketplace release guide](https://contributors.home-assistant.io/marketplace/guides/releases/) ·
[Catalog submission guide](https://contributors.home-assistant.io/marketplace/guides/catalog/)
