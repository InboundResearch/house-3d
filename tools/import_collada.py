"""Convert saved COLLADA mesh instances to the house viewer's mesh format."""
from io import BytesIO
from urllib.parse import unquote

import collada
from collada.lineset import BoundLineSet
from collada.material import Map
from collada.polygons import BoundPolygons
from collada.polylist import BoundPolylist
from collada.triangleset import BoundTriangleSet
import numpy as np


def parse_collada(data, load_texture):
    document = collada.Collada(BytesIO(data))
    if document.scene is None:
        raise ValueError('COLLADA model has no selected scene')

    def render_coordinates(points):
        if document.assetInfo.upaxis == 'Z_UP':
            return points[:, [0, 2, 1]] * (1, 1, -1)
        if document.assetInfo.upaxis == 'X_UP':
            return points[:, [1, 0, 2]] * (-1, 1, 1)
        return points

    vertices, indices, materials, uvs, uv_indices = [], [], [], [], []
    colors, maps = {}, {}
    line_min, line_max = None, None
    for instance in document.scene.objects('geometry'):
        mirrored = np.linalg.det(instance.matrix[:3, :3]) < 0
        order = [0, 2, 1] if mirrored else [0, 1, 2]
        for primitive in instance.primitives():
            if isinstance(primitive, BoundLineSet):
                # SketchUp often adds a clearance outline around a tool. Use its
                # extent for the saved placement, with no line faces in the mesh.
                points = render_coordinates(primitive.vertex[primitive.vertex_index].reshape(-1, 3))
                if points.size:
                    low, high = points.min(axis=0), points.max(axis=0)
                    line_min = low if line_min is None else np.minimum(line_min, low)
                    line_max = high if line_max is None else np.maximum(line_max, high)
                continue
            if isinstance(primitive, (BoundPolygons, BoundPolylist)):
                primitive = primitive.triangleset()
            if not isinstance(primitive, BoundTriangleSet) or not len(primitive):
                continue

            material = primitive.material
            name = (material.name or material.id) if material else ''
            if material and name not in colors and name not in maps:
                diffuse = material.effect.diffuse
                if isinstance(diffuse, Map):
                    texture = load_texture(unquote(diffuse.sampler.surface.image.path))
                    if texture is not None:
                        maps[name] = texture
                elif diffuse is not None:
                    colors[name] = list(diffuse[:3])

            vertex_offset = len(vertices) // 3
            vertices.extend(render_coordinates(primitive.vertex).ravel().tolist())
            indices.extend((primitive.vertex_index[:, order] + vertex_offset).ravel().tolist())
            materials.extend([name] * len(primitive))
            if primitive.texcoordset:
                uv_offset = len(uvs) // 2
                uvs.extend(primitive.texcoordset[0][:, :2].ravel().tolist())
                uv_indices.extend((primitive.texcoord_indexset[0][:, order] + uv_offset).ravel().tolist())
            else:
                uv_indices.extend([-1] * (3 * len(primitive)))

    if not indices:
        raise ValueError('COLLADA model has no supported triangle geometry')
    if line_min is not None:
        vertices.extend(line_min.tolist() + line_max.tolist())
    return {
        'vertices': vertices, 'indices': indices, 'materials': materials,
        'uvs': uvs, 'uvIndices': uv_indices, 'paneFaces': [],
        'colors': colors, 'maps': maps, 'glassMaterials': [],
        'keepModelFrame': line_min is not None,
    }
