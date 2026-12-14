from contextlib import redirect_stdout
import gzip
import io
import json
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from zipfile import ZipFile

from PIL import Image, ImageDraw

from tools.create_demo_house import create_house
from tools.import_sh3d import import_home, parse_obj


class DemoMaterialsTest(unittest.TestCase):
    def test_demo_lawn_tiles_at_the_same_scale_along_both_axes(self):
        with TemporaryDirectory() as directory:
            root = Path(directory)
            source = root / 'Pocket House.sh3d'
            create_house(source)
            with redirect_stdout(io.StringIO()):
                import_home(source, root / 'assets')
            with gzip.open(root / 'assets/house.json.gz') as packed:
                scene = json.load(packed)
            manifest = json.loads((root / 'assets/manifest.json').read_text())

        lawn = next(item for item in scene['furniture'] if item['id'] == 'garden-plot')
        lawn_model = scene['models'][lawn['model']]
        self.assertEqual(set(lawn_model['maps']), {'top0'})
        self.assertAlmostEqual(float(lawn['width']) / max(lawn_model['uvs'][::2]), 200)
        self.assertAlmostEqual(float(lawn['depth']) / max(lawn_model['uvs'][1::2]), 200)
        bricks = [wall['leftSideTexture'] for wall in scene['walls']
                  if (wall.get('leftSideTexture') or {}).get('image') == 'red_brick_03.jpg']
        self.assertEqual(len(bricks), 4)
        self.assertTrue(all(texture['width'] == texture['height'] == '100' for texture in bricks))
        self.assertEqual(manifest['missing_obj_maps'], [])
        self.assertEqual(manifest['proxy_models'], [])


class ImportLevelsTest(unittest.TestCase):
    def test_non_viewable_level_does_not_load_geometry_lights_or_textures(self):
        with TemporaryDirectory() as directory:
            root = Path(directory)
            with ZipFile(root / 'levels.sh3d', 'w') as archive:
                archive.writestr('Home.xml', """
                    <home>
                      <level id="ground"/>
                      <level id="upper" viewable="true"/>
                      <level id="hidden" viewable="false"/>
                      <wall id="visibleWall" level="upper"/>
                      <wall id="hiddenWall" level="hidden" arcExtent="1"/>
                      <room id="hiddenRoom" level="hidden">
                        <texture attribute="floorTexture" image="not-loaded.png"/>
                      </room>
                      <pieceOfFurniture id="hiddenFurniture" level="hidden" model="not-loaded.obj"/>
                      <furnitureGroup level="hidden">
                        <furnitureGroup><light id="hiddenLight"/></furnitureGroup>
                      </furnitureGroup>
                      <furnitureGroup level="ground">
                        <light id="visibleLight"/>
                      </furnitureGroup>
                    </home>""")
            with redirect_stdout(io.StringIO()):
                import_home(root / 'levels.sh3d', root / 'out')
            with gzip.open(root / 'out/house.json.gz') as source:
                scene = json.load(source)
            manifest = json.loads((root / 'out/manifest.json').read_text())
        self.assertEqual([level['id'] for level in scene['levels']], ['ground', 'upper'])
        self.assertEqual([wall['id'] for wall in scene['walls']], ['visibleWall'])
        self.assertEqual([light['id'] for light in scene['lights']], ['visibleLight'])
        self.assertEqual(scene['rooms'], [])
        self.assertEqual(scene['furniture'], [])
        self.assertEqual(scene['models'], {})
        self.assertEqual(scene['textures']['count'], 0)
        self.assertEqual(manifest['excluded_furniture_ids'], ['hiddenFurniture', 'hiddenLight'])


class ImportMaterialsTest(unittest.TestCase):
    def test_builtin_color_and_explicit_material_precedence(self):
        triangle = 'usemtl flltbrown\nv 0 0 0\nv 1 0 0\nv 0 1 0\nf 1 2 3\n'
        with TemporaryDirectory() as directory:
            root = Path(directory)
            with ZipFile(root / 'materials.sh3d', 'w') as archive:
                archive.writestr('Home.xml', '''
                    <home><level id="L"/>
                    <pieceOfFurniture level="L" model="builtin.obj"/>
                    <pieceOfFurniture level="L" model="painted.obj">
                      <property name="house3d.useMaterialShininess" value="true"/>
                      <property name="house3d.keepMobileMesh" value="true"/>
                      <material name="flltbrown" shininess=".85"/>
                    </pieceOfFurniture></home>''')
                archive.writestr('builtin.obj', triangle)
                archive.writestr('painted.obj', 'mtllib painted.mtl\n' + triangle)
                archive.writestr('painted.mtl', 'newmtl flltbrown\nKd .2 .4 .6\n')
            with redirect_stdout(io.StringIO()):
                import_home(root / 'materials.sh3d', root / 'out')
            with gzip.open(root / 'out/house.json.gz') as source:
                scene = json.load(source)
        models = scene['models']
        self.assertEqual(models['builtin.obj']['colors']['flltbrown'], [.2776, .1143, .0531])
        self.assertEqual(models['painted.obj']['colors']['flltbrown'], [.2, .4, .6])
        self.assertNotIn('useMaterialShininess', scene['furniture'][0])
        self.assertNotIn('keepMobileMesh', scene['furniture'][0])
        painted = scene['furniture'][1]
        self.assertTrue(painted['useMaterialShininess'])
        self.assertTrue(painted['keepMobileMesh'])
        self.assertEqual(painted['overrides']['flltbrown']['shininess'], '.85')


class ImportLightingTest(unittest.TestCase):
    def test_fixtures_inherit_color_temperature_with_per_light_override(self):
        with TemporaryDirectory() as directory:
            root = Path(directory)
            with ZipFile(root / 'lights.sh3d', 'w') as archive:
                archive.writestr('Home.xml', """
                    <home><level id="L"/>
                    <furnitureGroup id="group" name="Counter" level="L" description="Warm white, 2800K">
                      <light id="inherited" />
                      <light id="override" description="2,700 Kelvin" />
                    </furnitureGroup>
                    <light id="untagged" level="L" description="8W lamp" />
                    </home>""")
            with redirect_stdout(io.StringIO()):
                import_home(root / 'lights.sh3d', root / 'out')
            with gzip.open(root / 'out/house.json.gz') as scene:
                lights = {light['id']: light for light in json.load(scene)['lights']}
        self.assertEqual(lights['inherited']['color_temperature_kelvin'], 2800)
        self.assertEqual(lights['inherited']['group_id'], 'group')
        self.assertEqual(lights['override']['color_temperature_kelvin'], 2700)
        self.assertNotIn('color_temperature_kelvin', lights['untagged'])


    def test_emissive_material_uses_connected_surfaces_and_keeps_explicit_sources(self):
        with TemporaryDirectory() as directory:
            root = Path(directory)
            with ZipFile(root / 'lights.sh3d', 'w') as archive:
                archive.writestr('Home.xml', """
                    <home><level id="L"/>
                    <light id="derived" model="lamp.obj" level="L">
                      <lightSourceMaterial name="bulb"/>
                    </light>
                    <light id="explicit" model="lamp.obj" level="L">
                      <lightSourceMaterial name="bulb"/>
                      <lightSource x="0.5" y="0.5" z="1.0"/>
                    </light>
                    </home>""")
                archive.writestr('lamp.obj', """
                    v 0 0 0
                    v 10 0 10
                    v 10 10 0
                    v 1 7 2
                    v 3 7 2
                    v 1 9 2
                    v 7 7 8
                    v 9 7 8
                    v 7 9 8
                    usemtl housing
                    f 1 2 3
                    usemtl bulb
                    f 4 5 6
                    f 7 8 9
                    """)
            with redirect_stdout(io.StringIO()):
                import_home(root / 'lights.sh3d', root / 'out')
            with gzip.open(root / 'out/house.json.gz') as scene:
                lights = {light['id']: light['sources'] for light in json.load(scene)['lights']}
        self.assertEqual(len(lights['derived']), 2)
        for source, expected in zip(lights['derived'], [(0.2, 0.8, 0.8), (0.8, 0.2, 0.8)]):
            for axis, value in zip('xyz', expected):
                self.assertAlmostEqual(source[axis], value)
        self.assertEqual(lights['explicit'], [{'x': '0.5', 'y': '0.5', 'z': '1.0'}])


class ImportGeometryTest(unittest.TestCase):
    def test_carpet_with_transparent_corners_keeps_texture_uvs_and_square_placement_frame(self):
        tile = Image.new('RGBA', (48, 48), (0, 0, 0, 0))
        ImageDraw.Draw(tile).ellipse((1, 1, 46, 46), fill=(80, 150, 180, 255))
        png = io.BytesIO()
        tile.save(png, format='PNG')
        with TemporaryDirectory() as directory:
            root = Path(directory)
            with ZipFile(root / 'carpet.sh3d', 'w') as archive:
                archive.writestr('Home.xml', """
                    <home><level id="L"/>
                    <pieceOfFurniture id="round" level="L" catalogId="Puybaret#carpet" model="rug.obj">
                      <material name="carpet_carpet.jpg"><texture image="round.png"/></material>
                    </pieceOfFurniture>
                    <pieceOfFurniture id="tiled" level="L" catalogId="Puybaret#carpet" model="rug.obj">
                      <material name="carpet_carpet.jpg"><texture image="round.png" scale=".5"/></material>
                    </pieceOfFurniture></home>""")
                archive.writestr('rug.obj', 'usemtl carpet_carpet.jpg\nv 0 1 0\nv 1 1 0\nv 1 1 1\nf 1 2 3\n')
                archive.writestr('round.png', png.getvalue())
            with redirect_stdout(io.StringIO()):
                import_home(root / 'carpet.sh3d', root / 'out')
            with gzip.open(root / 'out/house.json.gz') as scene:
                imported = json.load(scene)
        round_rug, tiled_rug = imported['furniture']
        self.assertNotEqual(round_rug['model'], tiled_rug['model'])
        cutout = imported['models'][round_rug['model']]
        self.assertTrue(cutout['keepModelFrame'])
        self.assertEqual(cutout['vertices'][-6:], [0, 0, 0, 1, 1, 1])
        self.assertGreater(len(cutout['indices']), 36)
        self.assertLess(max(cutout['indices']), len(cutout['vertices']) // 3 - 2)
        for index, material in enumerate(cutout['materials']):
            if material != 'carpet_carpet.jpg':
                continue
            for vertex, texcoord in zip(cutout['indices'][index * 3 : index * 3 + 3],
                                        cutout['uvIndices'][index * 3 : index * 3 + 3]):
                x, y, z = cutout['vertices'][vertex * 3 : vertex * 3 + 3]
                u, v = cutout['uvs'][texcoord * 2 : texcoord * 2 + 2]
                self.assertEqual((x, y, z), (1 - v, 1, 1 - u))
                self.assertLess((x - .5) ** 2 + (z - .5) ** 2, .25)

    def test_shelf_unit_keeps_its_saved_mesh_and_placement(self):
        triangle = 'v 0 0 0\nv 1 0 0\nv 0 1 0\nf 1 2 3\n'
        with TemporaryDirectory() as directory:
            root = Path(directory)
            with ZipFile(root / 'shelves.sh3d', 'w') as archive:
                archive.writestr('Home.xml', """
                    <home><level id="L"/>
                      <furnitureGroup level="L">
                        <shelfUnit id="rack" model="rack.obj" x="30" y="75" elevation="2">
                          <shelf elevation="10"/>
                        </shelfUnit>
                        <shelfUnit id="hidden" model="rack.obj" visible="false"/>
                      </furnitureGroup>
                    </home>""")
                archive.writestr('rack.obj', triangle)
            with redirect_stdout(io.StringIO()):
                import_home(root / 'shelves.sh3d', root / 'out')
            with gzip.open(root / 'out/house.json.gz') as scene:
                imported = json.load(scene)
        rack, = imported['furniture']
        self.assertEqual({key: rack[key] for key in ('id', 'kind', 'level', 'x', 'y', 'elevation')}, {
            'id': 'rack', 'kind': 'pieceOfFurniture', 'level': 'L', 'x': '30', 'y': '75', 'elevation': '2',
        })
        self.assertEqual(imported['models'][rack['model']]['indices'], [0, 1, 2])

    def test_sliding_panel_tags_track_objects_and_groups(self):
        mesh = parse_obj('''v 0 0 0
v 1 0 0
v 0 1 0
o sweethome3d_opening_on_rail_1_panel
f 1 2 3
o frame
f 1 2 3
g sweethome3d_opening_on_rail_2_panel
f 1 2 3
g frame
f 1 2 3
''')
        self.assertEqual(mesh['railFaces'], {'1': [0], '2': [2]})

    def test_concave_door_frame_keeps_its_opening_and_corner_uvs(self):
        points = [(-2, 0), (-1, 0), (-1, 3), (1, 3), (1, 0), (2, 0), (2, 4), (-2, 4)]
        vertices = '\n'.join(f'v 1000 {x} {y}' for x, y in points)
        uvs = '\n'.join(f'vt {i / 10} .5' for i in range(8))
        for sign in (1, -1):
            order = list(range(1, 9))[::sign]
            face = ' '.join(f'{i}/{9 - i}' for i in order)
            mesh = parse_obj(f'{vertices}\n{uvs}\nusemtl frame\nf {face}\n')
            indices = mesh['indices']
            self.assertEqual(mesh['materials'], ['frame'] * 6)
            self.assertEqual(mesh['uvIndices'], [7 - i for i in indices])
            areas = []
            for i in range(0, len(indices), 3):
                a, b, c = [points[corner] for corner in indices[i:i + 3]]
                area = ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / 2
                self.assertGreater(area * sign, 0)
                areas.append(area)
            self.assertEqual(sum(areas), 10 * sign)

    def test_large_concave_hinged_obj_preserves_the_opening_and_uvs(self):
        corners = [(-2, 0), (-1, 0), (-1, 3), (1, 3), (1, 0), (2, 0), (2, 4), (-2, 4)]
        points = []
        for a, b in zip(corners, corners[1:] + corners[:1]):
            points.extend((a[0] + (b[0] - a[0]) * i / 40, a[1] + (b[1] - a[1]) * i / 40)
                          for i in range(40))
        vertices = '\n'.join(f'v 0 {x} {y}' for x, y in points)
        uvs = '\n'.join(f'vt {i / len(points)} .5' for i in range(len(points)))
        face = ' '.join(f'{i}/{len(points) + 1 - i}' for i in range(1, len(points) + 1))
        mesh = parse_obj(f'{vertices}\n{uvs}\ng sweethome3d_opening_on_hinge_1_panel\nf {face}\n')
        indices = mesh['indices']
        self.assertEqual(mesh['uvIndices'], [len(points) - 1 - i for i in indices])
        self.assertEqual(mesh['hingeFaces']['1'], list(range(len(indices) // 3)))
        area = 0
        for i in range(0, len(indices), 3):
            a, b, c = [points[corner] for corner in indices[i:i + 3]]
            area += ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / 2
        self.assertAlmostEqual(area, 10)
