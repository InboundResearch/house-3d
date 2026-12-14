# Building and configuring House 3D

## Renderer defaults

Ray-traced 3D enables progressive refinement, ceiling undersides, room-local
updates, window-guided skylight, and the skylight cache together. Room-local
updates need a matching room connectivity graph. The skylight guide needs
modeled glazed openings. The skylight cache needs a matching bake and applies
only when the relevant sky and shade conditions match.

To override a default for a Home Assistant installation, create
`<config>/house_3d/rendering.json` and reload the integration or restart Home
Assistant. Set any of these keys to `false` to disable it. Omitted keys use
the model preference or the enabled default.

```json
{
  "progressiveCamera": true,
  "showCeilingUndersides": true,
  "roomLocalUpdates": true,
  "guidedSkylight": true,
  "cachedSkylight": true
}
```

Manually built installations can put the same keys inside a `renderer`
object in `bindings.json` or in the panel's `config.renderer`.

## Build a configured model

```sh
.venv/bin/python tools/import_sh3d.py /path/to/model.sh3d --output /path/to/model-assets
npm run build -- --assets /path/to/model-assets /path/to/www /path/to/media
```

The import directory holds the model, texture sheet, and manifest. Supply a
`bindings.json` in that directory before building a configured panel. The
local import flow generates bindings automatically for its own preview. Use
custom bindings for live doors and shades.
The build writes the viewer and its mesh/lighting assets to the web directory
and textures to the media directory. An optional `room-connectivity.json`
beside the bindings enables room-local rendering updates for the exact
model and asset revisions it describes.

Use `--authenticated-model` for a Home Assistant panel whose model data must
require a login. The build places the model, bindings and lighting
assets in the media output. Install a Home Assistant view for those files at
`/api/house-view/assets/`. The public viewer bundle uses the Home Assistant
session to fetch them.

If a modeled stair opens into more than one room, `stair_ceiling_rooms` can
list additional room IDs by stair furniture ID. The stair opening cuts those
ceilings while keeping the room floors and neighboring ceilings.

Set the furniture property `house3d.useMaterialShininess` to `true` to use
the item's saved Sweet Home 3D material shininess for highlights in both 3D
views. Each material can retain its own finish, such as glossy paint and
matte tires on the same vehicle.

Set `house3d.keepMobileMesh` to `true` on furniture whose original geometry
should be preserved in the ray-traced view on phones.

`--panel-tag` sets the custom element and bundle basename. The optional
`--ios-canvas-copy` flag enables the separate iPhone presentation canvas.
Set `HOUSE_VIEW_PYTHON` to use another
Python environment. Site data and deployment recipes belong in the consuming
repository.

With `--split-lighting`, the renderer uses separate GPU draws for direct and
bounced light when WebGL supports a 32-bit float color buffer. Both draws use
the same tile jobs and sample coordinates, and the renderer accumulates
their sum once.

## Build the beta package

Run `npm run build:marketplace` after installing the local importer
dependencies. This regenerates the renderer, the editable demo, and the
prebuilt demo assets inside `custom_components/house_3d/`. The runtime files
all live under that directory. The build also writes the Marketplace ZIP
and a SHA-256 checksum under `dist/<version>/`. The Home Assistant integration
needs only the built files to open the demo. See the [Marketplace release
notes and verification](marketplace-release.md).

## Tests

```sh
npm test
.venv/bin/python -m unittest discover -s tests
npm run test:import
```

The import test generates its own single-floor model and exercises upload,
asset generation, ZIP validation, reload, and recovery from a failed replacement.
