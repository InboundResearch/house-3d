#!/usr/bin/env python3
"""Read a Sweet Home 3D archive without changing it; emit a portable scene."""
import argparse
from collections import defaultdict
import gzip
import hashlib
import json
import io
import posixpath
import re
import subprocess
from pathlib import Path, PurePosixPath
import xml.etree.ElementTree as ET
import zipfile

from PIL import Image, ImageChops, ImageDraw, ImageOps

if __package__:
    from .import_collada import parse_collada
else:
    from import_collada import parse_collada

TEXTURE_SIZE = 256
TEXTURE_COLUMNS = 8
DEFAULT_OBJ_MATERIALS = Path(__file__).with_name('sweethome-obj-defaults.mtl')
LIGHT_KELVIN = re.compile(r'(?<![\w.,])([1-9]\d{3,4}|[1-9]\d?,\d{3})\s*(?:kelvin|k)\b', re.IGNORECASE)


def description_kelvin(description):
    for match in LIGHT_KELVIN.finditer(description or ''):
        kelvin = int(match[1].replace(',', ''))
        if 1000 <= kelvin <= 40000:
            return kelvin
    return None


def material_light_sources(model, light, materials):
    """Locate emitters at the centers of connected emissive mesh surfaces."""
    if not model or not model['vertices']:
        return []
    flat = iter(model['vertices'])
    vertices = list(zip(flat, flat, flat))
    rotation = light.get('modelRotation')
    if rotation:
        values = list(map(float, rotation.split()))
        axes = [values[i:i + 3] for i in range(0, 9, 3)]
        vertices = [tuple(sum(a * b for a, b in zip(axis, point)) for axis in axes)
                    for point in vertices]

    neighbors = defaultdict(set)
    for index, material in enumerate(model['materials']):
        if material not in materials:
            continue
        a, b, c = (vertices[vertex] for vertex in model['indices'][3 * index:3 * (index + 1)])
        neighbors[a].update((b, c))
        neighbors[b].update((a, c))
        neighbors[c].update((a, b))
    if not neighbors:
        return []

    bounds = [(min(axis), max(axis)) for axis in zip(*vertices)]
    remaining = set(neighbors)
    centers = []
    while remaining:
        frontier = [remaining.pop()]
        component = []
        while frontier:
            point = frontier.pop()
            component.append(point)
            adjoining = neighbors[point] & remaining
            remaining.difference_update(adjoining)
            frontier.extend(adjoining)
        centers.append(tuple(
            ((min(axis) + max(axis)) / 2 - low) / (high - low) if high > low else .5
            for axis, (low, high) in zip(zip(*component), bounds)
        ))
    # OBJ/DAE are x-right, y-up. SH3D stores height in z and reverses depth.
    return [{'x': x, 'y': 1 - z, 'z': y} for x, y, z in sorted(centers)]


def face_triangles(vertices, indices):
    """Return triangles as face-corner indices, keeping each corner’s UV."""
    count = len(indices)
    fan = [(0, i, i + 1) for i in range(1, count - 1)]
    if count <= 3:
        return fan

    # Use the projection with the greatest signed area. Subtract an origin
    # first so a distant model origin does not affect the orientation tests.
    origin = vertices[indices[0] * 3:indices[0] * 3 + 3]
    points = [tuple(vertices[index * 3 + axis] - origin[axis] for axis in range(3))
              for index in indices]
    normal = []
    for axis in range(3):
        u, v = (axis + 1) % 3, (axis + 2) % 3
        normal.append(sum(a[u] * b[v] - a[v] * b[u] for a, b in zip(points, points[1:] + points[:1])))
    axis = max(range(3), key=lambda axis: abs(normal[axis]))
    planar = [(p[(axis + 1) % 3], p[(axis + 2) % 3]) for p in points]
    tolerance = max(max(abs(x), abs(y)) for x, y in planar) ** 2 * 1e-12
    if abs(normal[axis]) <= tolerance:
        return fan
    winding = 1 if normal[axis] > 0 else -1

    def turn(a, b, c):
        return winding * ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]))

    if all(turn(planar[i - 1], planar[i], planar[(i + 1) % count]) >= -tolerance for i in range(count)):
        return fan

    # Some catalog meshes include thousands of corners in one face. Three's
    # indexed Earcut implementation can handle those without an exhaustive scan.
    if count > 256:
        result = subprocess.run(
            ['node', str(Path(__file__).with_name('triangulate-face.mjs'))],
            input=json.dumps(planar), capture_output=True, text=True, check=True,
        )
        triangles = json.loads(result.stdout)
        if triangles:
            return [(a, b, c) if turn(planar[a], planar[b], planar[c]) >= 0 else (a, c, b)
                    for a, b, c in triangles]
        return fan

    # Clip ears from concave faces, such as a door frame with an open center.
    remaining = list(range(count))
    triangles = []
    while len(remaining) > 3:
        for i, current in enumerate(remaining):
            prev = remaining[i - 1]
            following = remaining[(i + 1) % len(remaining)]
            a, b, c = planar[prev], planar[current], planar[following]
            if turn(a, b, c) <= tolerance:
                continue
            if any(p not in (a, b, c)
                   and min(turn(a, b, p), turn(b, c, p), turn(c, a, p)) >= -tolerance
                   for p in (planar[corner] for corner in remaining)):
                continue
            triangles.append((prev, current, following))
            remaining.pop(i)
            break
        else:
            # Non-simple faces retain their previous import behavior.
            return fan
    triangles.append(tuple(remaining))
    return triangles


def parse_obj(text):
    vertices, triangles, materials, uvs, uv_indices = [], [], [], [], []
    material = ''
    groups = []
    object_name = ''
    pane_faces = []
    hinge_faces = {}
    hinge_groups = []
    rail_faces = {}
    rail_groups = []
    for line in text.splitlines():
        fields = line.partition('#')[0].split()
        if not fields:
            continue
        if fields[0] == 'v':
            vertices.extend(float(v) for v in fields[1:4])
        elif fields[0] == 'vt':
            uvs.extend(float(v) for v in fields[1:3])
        elif fields[0] in ('g', 'o'):
            if fields[0] == 'o':
                object_name = ' '.join(fields[1:])
            else:
                groups = fields[1:]
            hinge_groups = [match.group(1) for group in groups
                            if (match := re.match(r'sweethome3d_opening_on_hinge_(\d+)(?:_|$)', group.lower()))]
            rail_groups = sorted({match.group(1) for group in [object_name, *groups]
                                  if (match := re.match(r'sweethome3d_opening_on_rail_(\d+)(?:_|$)', group.lower()))})

        elif fields[0] == 'usemtl':
            material = ' '.join(fields[1:])
        elif fields[0] == 'f':
            def index(value, count):
                i = int(value)
                return i - 1 if i > 0 else count + i
            corners = [v.split('/') for v in fields[1:]]
            indices = [index(v[0], len(vertices) // 3) for v in corners]
            face_uvs = [index(v[1], len(uvs) // 2) if len(v) > 1 and v[1] else -1 for v in corners]
            for corners in face_triangles(vertices, indices):
                triangles.extend(indices[corner] for corner in corners)
                uv_indices.extend(face_uvs[corner] for corner in corners)
                if any(group.lower().startswith('sweethome3d_window_pane') for group in groups):
                    pane_faces.append(len(materials))
                for hinge in hinge_groups:
                    hinge_faces.setdefault(hinge, []).append(len(materials))
                for rail in rail_groups:
                    rail_faces.setdefault(rail, []).append(len(materials))
                materials.append(material)
    if not vertices or not triangles:
        raise ValueError('Empty or unsupported OBJ')
    model = {'vertices': vertices, 'indices': triangles, 'materials': materials, 'uvs': uvs,
             'uvIndices': uv_indices, 'paneFaces': pane_faces}
    if hinge_faces:
        model['hingeFaces'] = hinge_faces
    if rail_faces:
        model['railFaces'] = rail_faces
    return model


def parse_mtl(text):
    colors, maps, opacity, name = {}, {}, {}, ''
    for line in text.splitlines():
        fields = line.partition("#")[0].split()
        if not fields:
            continue
        if fields[0] == 'newmtl':
            name = ' '.join(fields[1:])
        elif fields[0] == 'Kd':
            colors[name] = [float(v) for v in fields[1:4]]
        elif fields[0] in ('d', 'Tr') and len(fields) > 1:
            value = float(fields[-1])
            opacity[name] = value if fields[0] == 'd' else 1 - value
        elif fields[0] == 'map_Kd' and len(fields) > 1:
            maps[name] = ' '.join(fields[1:])
    return colors, maps, opacity


def carpet_cutout(archive, texture, model):
    with Image.open(io.BytesIO(archive.read(texture['image']))) as image:
        alpha = ImageOps.exif_transpose(image).convert('RGBA').getchannel('A')
        alpha = alpha.resize((TEXTURE_SIZE, TEXTURE_SIZE), Image.Resampling.LANCZOS)
    if alpha.getextrema()[0] >= 128:
        return None
    mask = alpha.point(lambda value: 255 if value >= 128 else 0)
    points = set()
    for y in range(TEXTURE_SIZE):
        span = mask.crop((0, y, TEXTURE_SIZE, y + 1)).getbbox()
        if span:
            points.update(((span[0], y), (span[2] - 1, y)))
    if len(points) < 3:
        return None

    def hull_side(ordered):
        side = []
        for point in ordered:
            while len(side) >= 2:
                a, b = side[-2:]
                if (b[0] - a[0]) * (point[1] - a[1]) > (b[1] - a[1]) * (point[0] - a[0]):
                    break
                side.pop()
            side.append(point)
        return side[:-1]

    points = sorted(points)
    hull = hull_side(points) + hull_side(reversed(points))
    if len(hull) < 3:
        return None
    # Leave holes or substantial concavities to models that author those faces.
    convex_mask = Image.new('L', mask.size)
    ImageDraw.Draw(convex_mask).polygon(hull, fill=255)
    if ImageChops.subtract(convex_mask, mask).histogram()[255] > .02 * mask.histogram()[255]:
        return None

    uv_points = [((x + .5) / TEXTURE_SIZE, 1 - (y + .5) / TEXTURE_SIZE) for x, y in hull]
    count = len(hull)
    vertices = [component for height in (1, 0) for u, v in uv_points for component in (1 - v, height, 1 - u)]
    # Keep the original placement bounds without putting corners into the mesh.
    vertices.extend((0, 0, 0, 1, 1, 1))
    top = [(0, i + 1, i) for i in range(1, count - 1)]
    bottom = [(count, count + i, count + i + 1) for i in range(1, count - 1)]
    sides = []
    for i in range(count):
        j = (i + 1) % count
        sides.extend(((i, j, count + j), (i, count + j, count + i)))
    faces = top + bottom + sides
    return {
        **model, 'vertices': vertices, 'indices': [i for face in faces for i in face],
        'materials': ['carpet_carpet.jpg'] * len(top) + ['gray'] * (len(bottom) + len(sides)),
        'uvs': [value for point in uv_points for value in point],
        'uvIndices': [i for face in top for i in face] + [-1] * (3 * (len(bottom) + len(sides))),
        'keepModelFrame': True,
    }


class Textures:
    def __init__(self, archive):
        self.archive = archive
        self.entries = set(archive.namelist())
        self.layers = {}
        self.images = []
        self.missing_maps = set()

    def layer(self, entry):
        if entry not in self.layers:
            with Image.open(io.BytesIO(self.archive.read(entry))) as image:
                tile = ImageOps.exif_transpose(image).convert('RGB').resize(
                    (TEXTURE_SIZE, TEXTURE_SIZE), Image.Resampling.LANCZOS)
            self.layers[entry] = len(self.images)
            self.images.append(tile)
        return self.layers[entry]

    def material(self, element, attribute=None):
        texture = next((t for t in element.findall('texture') if t.get('attribute') == attribute), None)
        if texture is None:
            return None
        return {**texture.attrib, 'layer': self.layer(texture.attrib['image'])}

    def obj_map(self, mtl, reference):
        tokens = reference.split()
        transform = {}
        while tokens and tokens[0] in ('-s', '-o', '-t', '-bm'):
            option = tokens.pop(0)
            values = []
            for _ in range(1 if option == '-bm' else 3):
                if not tokens:
                    break
                try:
                    values.append(float(tokens[0]))
                except ValueError:
                    break
                tokens.pop(0)
            if option == '-s':
                transform['uvScale'] = (values + [1, 1])[:2]
            elif option == '-o':
                transform['uvOffset'] = (values + [0, 0])[:2]
        reference = ' '.join(tokens)
        parent = str(PurePosixPath(mtl).parent)
        reference = reference.replace(chr(92), '/')
        # Some legacy MTL exports store absolute paths even for bundled images.
        for name in (posixpath.normpath(posixpath.join(parent, reference)),
                     posixpath.join(parent, PurePosixPath(reference).name)):
            if name in self.entries:
                return {'layer': self.layer(name), **transform}
        self.missing_maps.add((mtl, PurePosixPath(reference).name))
        return None

    def sheet(self):
        columns = min(TEXTURE_COLUMNS, max(1, len(self.images)))
        rows = max(1, (len(self.images) + columns - 1) // columns)
        sheet = Image.new('RGB', (columns * TEXTURE_SIZE, rows * TEXTURE_SIZE))
        for layer, image in enumerate(self.images):
            sheet.paste(image, (layer % columns * TEXTURE_SIZE, layer // columns * TEXTURE_SIZE))
        encoded = io.BytesIO()
        sheet.save(encoded, format='WEBP', quality=88, method=6)
        data = encoded.getvalue()
        return data, {'size': TEXTURE_SIZE, 'columns': columns,
                      'count': len(self.images), 'sha256': hashlib.sha256(data).hexdigest()}


def import_home(source, output):
    before = hashlib.sha256(source.read_bytes()).hexdigest()
    material_defaults = DEFAULT_OBJ_MATERIALS.read_text()
    default_colors, _, _ = parse_mtl(material_defaults)
    with zipfile.ZipFile(source) as archive:
        root = ET.fromstring(archive.read('Home.xml'))
        level_elements = root.findall('level')
        excluded_levels = {e.get('id') for e in level_elements if e.get('viewable') == 'false'}
        levels = [dict(e.attrib) for e in level_elements if e.get('id') not in excluded_levels]
        # A newly saved single-floor home may have no explicit level elements.
        default_level = None
        if not level_elements:
            default_level = 'level-default'
            levels = [{'id': default_level, 'name': 'Ground floor', 'elevation': '0',
                       'height': root.get('wallHeight', '250'),
                       'floorThickness': root.get('floorThickness', '12')}]
        excluded_furniture = set()
        textures = Textures(archive)
        models = {}
        furniture, lights, material_lights = [], [], []
        def walk(parent, inherited_level=None, inherited_visible=True, group=None, group_id=None, inherited_kelvin=None):
            for e in parent:
                level = e.get('level', inherited_level)
                visible = inherited_visible and e.get('visible', 'true') != 'false'
                if e.tag == 'furnitureGroup':
                    # SH3D group child coordinates and elevations are already absolute.
                    walk(e, level, visible, e.get('name', group),
                         e.get('id') if e.get('name') else group_id,
                         description_kelvin(e.get('description')) or inherited_kelvin)
                elif e.tag in ('pieceOfFurniture', 'shelfUnit', 'doorOrWindow', 'light'):
                    if level in excluded_levels:
                        if e.get('id'):
                            excluded_furniture.add(e.get('id'))
                        continue
                    item = dict(e.attrib)
                    kind = 'pieceOfFurniture' if e.tag == 'shelfUnit' else e.tag
                    item.update(level=level, kind=kind, visible=visible)
                    properties = {p.get('name'): p.get('value') for p in e.findall('property')}
                    if properties.get('house3d.useMaterialShininess') == 'true':
                        item['useMaterialShininess'] = True
                    if properties.get('house3d.keepMobileMesh') == 'true':
                        item['keepMobileMesh'] = True
                    if kind == 'pieceOfFurniture' and 'house3d.visibleWhen' in properties:
                        item['presence'] = {
                            'entityId': properties.get('house3d.entity'),
                            'state': properties['house3d.visibleWhen'],
                        }
                        if properties.get('house3d.planSymbol'):
                            item['planSymbol'] = properties['house3d.planSymbol']
                    item['overrides'] = {
                        m.get('name'): {**m.attrib, 'texture': textures.material(m) if visible else None}
                        for m in e.findall('material')
                    }
                    item['texture'] = textures.material(e) if visible else None
                    if e.tag == 'light':
                        light = {**item, 'group': group, 'sources': [dict(s.attrib) for s in e.findall('lightSource')]}
                        if group_id:
                            light['group_id'] = group_id
                        kelvin = description_kelvin(e.get('description')) or inherited_kelvin
                        if kelvin is not None:
                            light['color_temperature_kelvin'] = kelvin
                        lights.append(light)
                        if not light['sources']:
                            material_names = {entry.attrib['name'] for entry in e.findall('lightSourceMaterial')
                                              if 'name' in entry.attrib}
                            if material_names:
                                material_lights.append((light, material_names))
                    if not visible or not e.get('model'):
                        continue
                    name = e.get('model')
                    if name not in models and name.lower().endswith('.dae'):
                        models[name] = parse_collada(archive.read(name), lambda path: textures.obj_map(name, path))
                    if name not in models and name.lower().endswith('.3ds'):
                        models[name] = {'vertices': [], 'indices': [], 'materials': [], 'proxy': True,
                                        'glassMaterials': [], 'colors': {}, 'maps': {}}
                    if name not in models:
                        obj = archive.read(name).decode('utf-8', errors='replace')
                        model = parse_obj(obj)
                        # Sweet Home 3D accepts built-in material names even
                        # when the OBJ has no companion MTL. Explicit Kd wins.
                        names = dict.fromkeys(model['materials'])
                        colors = {name: default_colors[name] for name in names if name in default_colors}
                        maps, opacity = {}, {}
                        for line in obj.splitlines():
                            if line.lstrip().startswith('mtllib '):
                                mtl = posixpath.normpath(str(PurePosixPath(name).parent / line.strip()[7:].strip()))
                                if mtl in textures.entries:
                                    mtl_colors, mtl_maps, mtl_opacity = parse_mtl(archive.read(mtl).decode('utf-8', errors='replace'))
                                    colors.update(mtl_colors)
                                    opacity.update(mtl_opacity)
                                    maps.update({material: textures.obj_map(mtl, ref) for material, ref in mtl_maps.items()})
                        # Glass fixtures with opaque shades (white_glass_off, for example)
                        # are solid unless the MTL marks the material translucent.
                        def is_glass(material):
                            name = material.lower()
                            named_glass = re.fullmatch(r'glass(?:_generic)?(?:\.\d+)?|glasstransparent', name)
                            return bool(named_glass or ('glass' in name and opacity.get(material, 1) < 0.98))
                        model['glassMaterials'] = [material for material in names if is_glass(material)]
                        model['colors'] = colors
                        model['maps'] = maps
                        models[name] = model
                    if item.get('catalogId') == 'Puybaret#carpet':
                        top = item['overrides'].get('carpet_carpet.jpg', {})
                        texture = item['texture'] or top.get('texture')
                        # The catalog carpet maps one complete, untransformed tile to its top.
                        if texture and all(float(texture.get(key, default)) == default for key, default in
                                           [('angle', 0), ('scale', 1), ('xOffset', 0), ('yOffset', 0)]):
                            variant = name + '#cutout:' + texture['image']
                            if variant not in models:
                                cutout = carpet_cutout(archive, texture, models[name])
                                if cutout:
                                    models[variant] = cutout
                            if variant in models:
                                item['model'] = variant
                    furniture.append(item)
        walk(root, inherited_level=default_level)
        for light, materials in material_lights:
            light['sources'] = material_light_sources(models.get(light.get('model')), light, materials)
        def level_attributes(element):
            return {'level': default_level, **element.attrib} if default_level else element.attrib

        rooms = [{**level_attributes(e),
                  'points': [[float(p.get('x')), float(p.get('y'))] for p in e.findall('point')],
                  'floorTexture': textures.material(e, 'floorTexture')} for e in root.findall('room')
                 if e.get('level') not in excluded_levels]
        licenses = '\n\n'.join(name + '\n' + archive.read(name).decode('utf-8', errors='replace') for name in archive.namelist() if 'license' in name.lower() and not name.endswith('/'))
        walls = [{**level_attributes(e),
                  'leftSideTexture': textures.material(e, 'leftSideTexture'),
                  'rightSideTexture': textures.material(e, 'rightSideTexture')} for e in root.findall('wall')
                 if e.get('level') not in excluded_levels]
        curved = [w['id'] for w in walls if abs(float(w.get('arcExtent', 0))) > 1e-6]
        if curved:
            raise ValueError('Curved walls need an importer extension: ' + ', '.join(curved))
        sheet, texture_info = textures.sheet()
        if texture_info['count'] > 256:
            raise ValueError('More than 256 textures exceed the portable WebGL 2 layer limit')
        scene = {'schema': 3, 'textures': texture_info, 'levels': levels, 'rooms': rooms, 'walls': walls,
                 'furniture': furniture, 'lights': lights, 'models': models}
    after = hashlib.sha256(source.read_bytes()).hexdigest()
    if before != after:
        raise RuntimeError('Source changed during import; retry from a stable model')
    output.mkdir(parents=True, exist_ok=True)
    # Deterministic gzip, no source path or personally identifying archive metadata.
    palette_notice = '\n'.join(line.removeprefix('# ').removeprefix('#')
                               for line in material_defaults.partition('\nnewmtl ')[0].splitlines())
    (output / 'model-licenses.txt').write_text(
        (licenses or 'Model assets derived from the owner-provided Sweet Home 3D archive.')
        + '\n\nSweet Home 3D default OBJ material palette\n' + palette_notice.strip() + '\n'
    )
    (output / 'textures.webp').write_bytes(sheet)
    encoded = json.dumps(scene, separators=(',', ':'), allow_nan=False).encode()
    with (output / 'house.json.gz').open('wb') as f:
        f.write(gzip.compress(encoded, mtime=0))
    manifest = {'schema': 3, 'textures': texture_info, 'missing_obj_maps': sorted(textures.missing_maps), 'source_sha256': before, 'asset_sha256': hashlib.sha256((output / 'house.json.gz').read_bytes()).hexdigest(),
                'counts': {k: len(scene[k]) for k in ('levels', 'rooms', 'walls', 'furniture', 'lights', 'models')},
                'proxy_models': [name for name, m in models.items() if m.get('proxy')],
                'triangles_in_unique_models': sum(len(m['indices']) // 3 for m in models.values()),
                'limitations': ['OBJ and COLLADA furnishings use their meshes; 3DS furnishings use bounding-box proxies.',
                                'Diffuse textures are resized to 256×256. Identified glass panes are removed; mirrors remain opaque.',
                                'Walls use rectangular openings; baseboards are omitted, and ceilings use room outlines and level heights.']}
    if excluded_furniture:
        manifest['excluded_furniture_ids'] = sorted(excluded_furniture)
    (output / 'manifest.json').write_text(json.dumps(manifest, indent=2) + '\n')
    print(json.dumps(manifest, indent=2))


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('source', type=Path)
    p.add_argument('--output', type=Path, required=True)
    a = p.parse_args()
    import_home(a.source, a.output)
