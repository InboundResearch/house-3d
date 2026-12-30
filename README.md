# House 3D

House 3D adds an interactive model of your home to the Home Assistant sidebar.
You can orbit the model, switch floors, and see how sunlight and linked lights
change a room. The viewer has ray-traced and raster 3D modes.

## Pocket House gallery

![Elevated three-quarter view of Pocket House at dusk in the Home Assistant sidebar](docs/pocket-house-exterior.png)

*Pocket House from above at dusk.*

<!-- ha-marketplace:exclude-start -->
<details>
<summary>Watch the 20-second tour of Pocket House</summary>

![Pocket House at dusk, then the lounge pendant switching on and the lit window from outside](docs/pocket-house-tour.webp)

[Download the film](https://github.com/InboundResearch/house-3d/releases/download/0.1.1/Pocket-House.mp4) · [Download without titles or overlays](https://github.com/InboundResearch/house-3d/releases/download/0.1.1/Pocket-House-Clean.mp4)

</details>
<!-- ha-marketplace:exclude-end -->

| Inside at dusk | From the sidewalk at dusk |
| --- | --- |
| ![The warm pendant lights the sofa, oak floor, and coffee table](docs/pocket-house.png) | ![The front window glows against the brick exterior and sidewalk](docs/pocket-house-front.png) |

## Try Pocket House

Choose **Explore Pocket House** when adding the integration, then open
**House 3D** in the sidebar. The demo opens at dusk. Use **View options** to try
sunny, cloudy, or night lighting.

To try your own lights, open **Settings → Devices & services → House 3D**
and choose **Configure → Link a modeled light**. Select **Lounge pendant**,
then choose a Home Assistant light or switch. Turn it on and off in Home
Assistant to see the coffee table light up. Clear the selection to restore
the demo light.

<!-- ha-marketplace:exclude-start -->
For an **empty test instance**, the [Pocket House sample ZIP](https://github.com/InboundResearch/house-3d/releases/download/0.1.2/Pocket-House-Sample.zip)
includes the integration and a [virtual pendant](docs/examples/pocket-house.yaml).
Follow `START HERE.txt` in the ZIP. Extracting it over an existing setup
would replace `configuration.yaml`.
<!-- ha-marketplace:exclude-end -->

The [Pocket House model](custom_components/house_3d/demo/Pocket%20House.sh3d)
can be opened and edited in Sweet Home 3D. The furniture and materials are
[credited separately](tools/demo-assets/ASSET-LICENSES.txt).

<!-- ha-marketplace:exclude-start -->
## Install House 3D

House 3D requires Home Assistant 2026.11 or later.

[Add House 3D in Home Assistant Marketplace](https://my.home-assistant.io/redirect/marketplace_repository/?owner=InboundResearch&repository=house-3d&category=integration).
Connect GitHub if Marketplace prompts you, then choose **Install**. After a
restart, add **House 3D** under **Settings → Devices & services**.

For a manual install, extract `house_3d.zip` from the
[latest GitHub release](https://github.com/InboundResearch/house-3d/releases/latest)
into `<config>/custom_components/house_3d/`. Restart Home Assistant and add
**House 3D** under **Settings → Devices & services**. To upgrade manually,
replace the integration directory and restart Home Assistant. Your model and
light links are kept.
<!-- ha-marketplace:exclude-end -->

## Bring your own house

1. Open a Sweet Home 3D project in the [local importer](#import-a-model-locally).
2. Check the preview and download the Home Assistant model bundle.
3. In Home Assistant, choose **Use my own house** during setup or
   **Configure → Replace the model** for an existing installation. Upload the ZIP.

To connect a modeled fixture to a Home Assistant light or switch, use
**Configure → Link a modeled light**.

Keep your model ZIP if you want to use it again. After a different model
loads, including Pocket House, House 3D deletes unused uploads to save
space in Home Assistant backups. Removing the integration also deletes
unused uploads. Updates and restarts keep your model and light links.

## Import a model locally

Install Node.js 22+ and Python 3.10+, then run these commands from the checkout.

```sh
npm ci
python3 -m venv .venv
.venv/bin/pip install -r tools/requirements.txt
npm run local
```

On Windows, use `py` to create the environment and `.venv\Scripts\python.exe -m pip`
to install the requirements.

Open [localhost:8767](http://localhost:8767) and drop in a `.sh3d` file. The preview
shows the result and flags missing textures and simplified objects. Home
Assistant accepts model bundles up to 95 MiB.

<!-- ha-marketplace:exclude-start -->
[Build and renderer configuration](docs/building.md) · [Marketplace release notes](docs/marketplace-release.md)
<!-- ha-marketplace:exclude-end -->

House 3D is released under the [MIT license](LICENSE).
