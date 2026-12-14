# House 3D 0.1.0b5

## Release notes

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
The beta supports Home Assistant 2026.11.0 and later.

## Release files

Run `npm run build:marketplace` to build the integration and generate
`dist/0.1.0b5/house_3d.zip` and `dist/0.1.0b5/house_3d.zip.sha256`.
The Marketplace extracts the ZIP into `custom_components/house_3d/`.
Use the version in the integration manifest as the release tag and attach
`house_3d.zip` with that exact filename.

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

The private repository has the listing description, topics, and issue tracker.
The integration also has the catalog manifest, brand icon, translations,
README previews, and both required GitHub validation jobs.

Once the repository is public, run the HACS and Hassfest jobs on the release
revision. The HACS action checks public repositories. Publish the beta as a
GitHub pre-release and share the Marketplace repository link with opt-in
testers. For the default catalog, follow the submission guide with passing
public checks and a full GitHub release.
[Home Assistant Marketplace release guide](https://contributors.home-assistant.io/marketplace/guides/releases/) ·
[Catalog submission guide](https://contributors.home-assistant.io/marketplace/guides/catalog/)
