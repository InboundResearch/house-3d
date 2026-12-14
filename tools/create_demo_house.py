"""Generate the original Pocket House Sweet Home 3D project shipped under MIT."""

from math import cos, sin, tau
from pathlib import Path
import sys
from xml.etree.ElementTree import Element, SubElement, indent, tostring
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo


def add(parent, tag, **attributes):
    return SubElement(parent, tag, {key: str(value) for key, value in attributes.items()})


class FurnitureModel:
    """A Sweet Home 3D OBJ assembled from original colored pieces."""

    def __init__(self, name):
        self.name = name
        self.vertices = []
        self.faces = []
        self.texcoords = []
        self.materials = {}
        self.maps = {}

    def box(self, bounds, color, *, pane=False, top_texture=None, repeats=(1, 1)):
        x, y, z, X, Y, Z = bounds
        base = len(self.vertices) + 1
        self.vertices.extend([(x, y, z), (X, y, z), (X, Y, z), (x, Y, z),
                              (x, y, Z), (X, y, Z), (X, Y, Z), (x, Y, Z)])
        material = "glass" if pane else f"paint{color}"
        self.materials[material] = tuple(int(color[i:i + 2], 16) / 255 for i in (0, 2, 4))
        if pane:
            self.faces.append("g sweethome3d_window_pane")
        self.faces.append(f"usemtl {material}")
        top = (3, 7, 6, 2)
        for face in ((0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4),
                     (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)):
            if not top_texture or face != (2, 3, 7, 6):
                self.faces.append("f " + " ".join(str(base + i) for i in face))
                continue
            # Use horizontal coordinates for the whole top and keep its vertical edges plain.
            material_name = f"top{len(self.maps)}"
            self.materials[material_name] = (1, 1, 1)
            self.maps[material_name] = top_texture
            uv_base = len(self.texcoords) + 1
            u, v = repeats
            self.texcoords.extend(((0, 0), (0, v), (u, v), (u, 0)))
            self.faces.append(f"usemtl {material_name}")
            self.faces.append("f " + " ".join(f"{base + i}/{uv_base + j}" for j, i in enumerate(top)))
            self.faces.append(f"usemtl {material}")
        if pane:
            self.faces.append("g")

    def revolve(self, profile, color, *, closed=False):
        """Join successive rings around a vertical axis."""
        segments = 20
        base = len(self.vertices) + 1
        for radius, height in profile:
            self.vertices.extend((radius * cos(tau * i / segments), height, radius * sin(tau * i / segments))
                                 for i in range(segments))
        material = f"paint{color}"
        self.materials[material] = tuple(int(color[i:i + 2], 16) / 255 for i in (0, 2, 4))
        self.faces.append(f"usemtl {material}")
        rings = len(profile)
        for ring in range(rings if closed else rings - 1):
            for i in range(segments):
                following = (i + 1) % segments
                lower = base + ring * segments
                upper = base + ((ring + 1) % rings) * segments
                self.faces.append(f"f {lower + i} {upper + i} {upper + following} {lower + following}")

    def files(self):
        obj = [f"mtllib {self.name}.mtl", *(f"v {x} {y} {z}" for x, y, z in self.vertices),
               *(f"vt {u} {v}" for u, v in self.texcoords), *self.faces]
        mtl = []
        for name, (r, g, b) in self.materials.items():
            mtl.extend((f"newmtl {name}", f"Kd {r:.3f} {g:.3f} {b:.3f}", f"d {0.22 if name == 'glass' else 1}"))
            if name in self.maps:
                mtl.append(f"map_Kd {self.maps[name]}")
        return {f"{self.name}.obj": "\n".join(obj) + "\n", f"{self.name}.mtl": "\n".join(mtl) + "\n"}


DEMO_ASSETS = Path(__file__).with_name("demo-assets")


def create_house(target):
    home = Element("home", {"version": "7600", "name": "Pocket House",
                            "wallHeight": "260", "camera": "topCamera"})
    add(home, "level", id="ground", name="Ground floor", elevation=0, floorThickness=18, height=260,
        visible="true", viewable="true", elevationIndex=0)
    home.set("selectedLevel", "ground")

    def item(tag, name, model, x, y, width, depth, height, **attributes):
        return add(home, tag, id=name.lower().replace(" ", "-"), name=name, model=f"{model}/{model}.obj",
                   level="ground", x=x, y=y, width=width, depth=depth, height=height, **attributes)

    table = FurnitureModel("table")
    table.box((-.5, .85, -.5, .5, 1, .5), "b98053")
    for x in (-.38, .27):
        for z in (-.38, .27):
            table.box((x, 0, z, x + .11, .85, z + .11), "644938")

    cabinet = FurnitureModel("cabinet")
    cabinet.box((-.5, 0, -.5, .5, .9, .5), "476266")
    cabinet.box((-.5, .9, -.5, .5, 1, .5), "d9cbb3")
    for x in (-.34, .02, .30):
        cabinet.box((x, .68, .5, x + .12, .72, .54), "b6874c")

    rug = FurnitureModel("rug")
    rug.box((-.5, 0, -.5, .5, 1, .5), "938b76",
            top_texture="poly_wool_herringbone.jpg", repeats=(5.4, 4.4))

    trim = FurnitureModel("trim")
    trim.box((-.5, 0, -.5, .5, 1, .5), "d4cec0")

    window = FurnitureModel("window")
    for x in (-.5, -.024, .45):
        window.box((x, 0, -.5, x + .05, 1, .5), "ddd3bf")
    for y in (0, .95):
        window.box((-.5, y, -.5, .5, y + .05, .5), "ddd3bf")

    window.box((-.46, .04, -.02, .46, .96, .02), "aed5db", pane=True)

    door = FurnitureModel("door")
    door.box((-.5, 0, -.5, .5, 1, .5), "a96f49")
    lamp = FurnitureModel("lamp")
    lamp.revolve([(.5, .16), (.34, .49), (.13, .62), (.075, .66),
                  (.029, .69), (.029, 1), (.014, 1), (.014, .68),
                  (.062, .64), (.11, .59), (.32, .47), (.468, .16)], "69503c", closed=True)
    lamp.revolve([(.03, 0), (.14, .06), (.18, .14), (.11, .28), (.03, .31)], "ffdb98")

    floor_lamp = FurnitureModel("floor-lamp")
    floor_lamp.revolve([(.33, 0), (.33, .025), (.037, .03), (.037, .83)], "51493c")
    floor_lamp.revolve([(.5, .78), (.27, .99), (.23, 1), (.235, .984),
                        (.468, .78)], "d1ad73", closed=True)
    floor_lamp.revolve([(.03, .76), (.13, .79), (.16, .84), (.03, .89)], "ffe6bf")

    garden = FurnitureModel("garden")
    # Leafy Grass represents a two-metre square. The rectangular yard uses the
    # corresponding number of tiles along each axis instead of stretching one tile.
    garden.box((-.5, 0, -.5, .5, 1, .5), "484335",
               top_texture="leafy_grass.jpg", repeats=(1060 / 200, 810 / 200))
    paving = FurnitureModel("paving")
    paving.box((-.5, 0, -.5, .5, 1, .5), "85817b",
               top_texture="concrete_pavement.jpg", repeats=(118 / 180, 100 / 180))
    step = FurnitureModel("step")
    step.box((-.5, 0, -.5, .5, 1, .5), "85817b",
             top_texture="concrete_pavement.jpg", repeats=(112 / 180, 33 / 180))
    item("pieceOfFurniture", "Garden plot", "garden", 380, 170, 1060, 810, 20, elevation=-30)
    for index in range(9):
        item("pieceOfFurniture", f"Sidewalk slab {index + 1}", "paving", -100 + index * 120,
             -164, 118, 100, 4, elevation=-10)
    for index in range(3):
        item("pieceOfFurniture", f"Entry path slab {index + 1}", "step", 170,
             -95 + index * 35, 112, 33, 5 + 2 * index, elevation=-10)

    item("doorOrWindow", "Garden window", "window", 225, 460, 220, 19, 125, elevation=85,
         boundToWall="true", wallThickness="0.85", wallDistance="0.075", cutOutShape="M0,0 v1 h1 v-1 z")
    item("doorOrWindow", "Kitchen window", "window", 610, 460, 140, 19, 105, elevation=110,
         boundToWall="true", wallThickness="0.85", wallDistance="0.075", cutOutShape="M0,0 v1 h1 v-1 z")
    item("doorOrWindow", "Lounge street window", "window", 343, 0, 172, 19, 132, elevation=68,
         boundToWall="true", wallThickness="0.85", wallDistance="0.075", cutOutShape="M0,0 v1 h1 v-1 z")
    entry = item("doorOrWindow", "Front door", "door", 170, 0, 94, 16, 212,
         boundToWall="true", wallThickness="1", wallDistance="0", cutOutShape="M0,0 v1 h1 v-1 z")
    add(entry, "texture", image="oak_veneer_01.jpg", name="Oak veneer", width=180, height=180)
    item("pieceOfFurniture", "Lounge sofa", "sofa", 176, 383, 181, 82, 73, angle="3.14159265")
    item("pieceOfFurniture", "Throw pillow", "pillow", 122, 391, 45, 31, 41,
         angle="3.05", elevation=39)
    item("pieceOfFurniture", "Wool rug", "rug", 190, 283, 270, 220, 1)
    coffee = item("pieceOfFurniture", "Marble coffee table", "coffee-table", 182, 265, 85, 85, 41, elevation=1)
    add(coffee, "property", name="house3d.useMaterialShininess", value="true")
    add(coffee, "material", name="diffuse", shininess=".32")
    item("pieceOfFurniture", "Potted succulent", "succulent", 199, 266, 15, 15, 21, elevation=42)
    item("pieceOfFurniture", "Framed painting", "wall-art", 10.5, 336, 82, 3.6, 55,
         elevation=142, angle="-1.5707963")
    item("pieceOfFurniture", "Lounge rear skirting", "trim", 234, 451, 445, 2, 9)
    item("pieceOfFurniture", "Lounge west skirting", "trim", 9, 230, 2, 439, 9)
    item("pieceOfFurniture", "Lounge entry skirting", "trim", 332, 9, 224, 2, 9)
    item("pieceOfFurniture", "Kitchen rear skirting", "trim", 613, 451, 277, 2, 9)
    sideboard = item("pieceOfFurniture", "Kitchen sideboard", "cabinet", 665, 388, 132, 56, 91)
    add(sideboard, "property", name="house3d.useMaterialShininess", value="true")
    add(sideboard, "material", name="paintd9cbb3", shininess=".55")
    breakfast = item("pieceOfFurniture", "Breakfast table", "table", 594, 162, 105, 78, 73)
    add(breakfast, "texture", image="oak_veneer_01.jpg", name="Oak veneer", width=180, height=180)
    for name, x, y, power, kelvin in (("Lounge pendant", 182, 265, .72, 3050),
                                      ("Kitchen pendant", 596, 165, .32, 3250)):
        light = item("light", name, "lamp", x, y, 37, 37, 42,
                     elevation=218, power=power, description=f"{kelvin}K")
        add(light, "lightSource", x=".5", y=".5", z=".04", color="ffe2be", diameter=".18")

    reading_lamp = item("light", "Lounge reading lamp", "floor-lamp", 357, 71, 38, 38, 157,
                        power=".53", description="2800K")
    add(reading_lamp, "lightSource", x=".5", y=".5", z=".77", color="ffcc92", diameter=".19")

    for name, start, end, previous, following in [
        ("south", (0, 0), (760, 0), "west", "east"),
        ("east", (760, 0), (760, 460), "south", "north"),
        ("north", (760, 460), (0, 460), "east", "west"),
        ("west", (0, 460), (0, 0), "north", "south"),
        ("partition", (463, 460), (463, 192), None, None),
    ]:
        wall = add(home, "wall", id=name, level="ground", xStart=start[0], yStart=start[1],
                   xEnd=end[0], yEnd=end[1], thickness=16 if previous else 12, height=260,
                   leftSideColor="ffe7ddca", rightSideColor="fff4eada")
        if previous:
            wall.set("wallAtStart", previous)
            wall.set("wallAtEnd", following)
            add(wall, "texture", attribute="leftSideTexture",
                image="red_brick_03.jpg", name="Red brick", width=100, height=100)
            add(wall, "texture", attribute="rightSideTexture",
                image="painted_plaster_wall.jpg", name="Painted plaster", width=200, height=200)
        else:
            for side in ("leftSideTexture", "rightSideTexture"):
                add(wall, "texture", attribute=side,
                    image="painted_plaster_wall.jpg", name="Painted plaster", width=200, height=200)

    for name, x0, x1, color in [("Lounge", 8, 460, "ffd0ad83"), ("Kitchen", 466, 752, "ffbfcdc0")]:
        room = add(home, "room", id=name.lower(), level="ground", name=name,
                   floorColor=color, ceilingColor="fff2e9d9")
        for x, y in ((x0, 8), (x1, 8), (x1, 452), (x0, 452)):
            add(room, "point", x=x, y=y)
        add(room, "texture", attribute="floorTexture",
            image="wood_floor.jpg", name="Oak planks", width=170, height=170)
    indent(home)
    files = {"Home.xml": tostring(home, encoding="utf-8", xml_declaration=True)}
    for name in ("wood_floor.jpg", "oak_veneer_01.jpg", "painted_plaster_wall.jpg",
                 "red_brick_03.jpg", "ASSET-LICENSES.txt"):
        files[name] = (DEMO_ASSETS / name).read_bytes()
    furniture = [model.files() for model in (table, cabinet, rug, trim, window, door, lamp,
                                             floor_lamp, garden, paving, step)]
    for name in ("sofa", "coffee-table", "pillow", "succulent", "wall-art"):
        furniture.append({f"{name}.obj": (DEMO_ASSETS / f"{name}.obj").read_bytes(),
                          f"{name}.mtl": (DEMO_ASSETS / f"{name}.mtl").read_text()})
    for model_files in furniture:
        # Sweet Home 3D's Save As copies a model directory together with its OBJ.
        # An OBJ stored at the archive root can lose its MTL and maps on save.
        model_dir = Path(next(iter(model_files))).stem
        for name, contents in model_files.items():
            files[f"{model_dir}/{name}"] = contents
            if name.endswith(".mtl"):
                for line in contents.splitlines():
                    if line.startswith("map_Kd "):
                        texture = line.removeprefix("map_Kd ")
                        files[f"{model_dir}/{texture}"] = (DEMO_ASSETS / texture).read_bytes()
    target.parent.mkdir(parents=True, exist_ok=True)
    with ZipFile(target, "w") as archive:
        for name, content in files.items():
            archive.writestr(ZipInfo(name), content, compress_type=ZIP_DEFLATED)


if __name__ == "__main__":
    create_house(Path(sys.argv[1]))
