import * as T from 'three';
import { partitionPhotonReceivers } from './photon-receiver.js';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { MAX_PHOTON_SURFACES } from './photon-grid.js';
import { SHADE_TAG } from './shade-position.js';
import { ARCHITECTURAL_JOIN_DISTANCE, sliceWallFootprint, wallFootprints, wallPlanPoint } from './wall-footprints.js';

const n = (o, k, fallback = 0) => Number(o[k] ?? fallback);
const shine = (o, k) => T.MathUtils.clamp(n(o, k), 0, 1);
const color = (value, fallback) => value ? new T.Color(`#${value.slice(-6)}`) : new T.Color(fallback);

function materialCoordinates(texture, u, v, physical = true) {
  if (!texture || texture.layer == null) return [0, 0, 0];
  const scale = n(texture, 'scale', 1);
  const angle = n(texture, 'angle');
  const cos = Math.cos(angle), sin = Math.sin(angle);
  const x = (u * cos + v * sin) / (scale * (physical ? n(texture, 'width', 100) : 1));
  const y = (-u * sin + v * cos) / (scale * (physical ? n(texture, 'height', 100) : 1));
  return [x + n(texture, 'xOffset'), 1 - y - n(texture, 'yOffset'), texture.layer + 1];
}

function floorCoordinates(texture, u, v) {
  const width = n(texture, 'width', 100), height = n(texture, 'height', 100);
  const sizeX = n(texture, 'scale', 1) * (width > 0 ? width : 100);
  const sizeY = n(texture, 'scale', 1) * (height > 0 ? height : 100);
  const angle = n(texture, 'angle');
  const cos = Math.cos(angle), sin = Math.sin(angle);
  // Sweet Home translates the physical coordinates before rotating and scaling.
  const x = u - n(texture, 'xOffset') * sizeX;
  const y = v - n(texture, 'yOffset') * sizeY;
  return [(x * cos - y * sin) / sizeX, 1 - (x * sin + y * cos) / sizeY, texture.layer + 1];
}

// The fourth UV component tags geometry: 1 hides overhead surfaces from camera rays,
// negative values identify lamp housings, and live shade tags start at 128.
function paint(geometry, surface, surfaceTag = 0, surfaceId = 0) {
  if (geometry.index) {
    const flat = geometry.toNonIndexed();
    geometry.dispose();
    geometry = flat;
  }
  const position = geometry.attributes.position;
  // The color texture also carries the surface shine in alpha.
  const colors = new Float32Array(position.count * 4);
  const uvLayers = new Float32Array(position.count * 4);
  const photonSurfaces = new Float32Array(position.count);
  for (let i = 0; i < position.count; i += 3) {
    const { tint, coordinates, shininess = 0, receiver = surfaceId } = surface(i);
    for (let j = i; j < i + 3; j++) {
      const offset = j * 4;
      colors[offset] = tint.r;
      colors[offset + 1] = tint.g;
      colors[offset + 2] = tint.b;
      colors[offset + 3] = shininess;
      if (coordinates) uvLayers.set(coordinates(j), j * 4);
      uvLayers[j * 4 + 3] = surfaceTag;
      photonSurfaces[j] = receiver;
    }
  }
  geometry.deleteAttribute('uv');
  geometry.deleteAttribute('normal');
  geometry.clearGroups();
  geometry.setAttribute('color', new T.BufferAttribute(colors, 4));
  geometry.setAttribute('uvLayer', new T.BufferAttribute(uvLayers, 4));
  geometry.setAttribute('photonSurface', new T.BufferAttribute(photonSurfaces, 1));
  return geometry;
}

const white = new T.Color(0xffffff);
const slabEdge = new T.Color('#9d9990');

function buildSlabEdges(polygons, top, depth, receiver) {
  const bottom = top - depth / 100;
  const vertices = [];
  for (const polygon of polygons) for (const ring of polygon) {
    // The room union supplies closed rings for the boundary and any holes.
    for (let i = 1; i < ring.length; i++) {
      const [x0, z0] = ring[i - 1].map(value => value / 100);
      const [x1, z1] = ring[i].map(value => value / 100);
      vertices.push(x0, top, z0, x1, top, z1, x1, bottom, z1,
        x0, top, z0, x1, bottom, z1, x0, bottom, z0);
    }
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
  return paint(geometry, () => ({ tint: slabEdge }), 0, receiver);
}

export function lightFixtureTags(scene) {
  return new Map((scene.lights ?? []).map(({ id }, index) => [id, -(index + 1)]));
}

export function lightPositions(light, level) {
  const angle = n(light, 'angle');
  return (light.sources?.length ? light.sources : [{ x: .5, y: .5, z: .8 }]).map(s => {
    const x = (n(s, 'x', .5) - .5) * n(light, 'width');
    // SH3D normalized source y goes toward the back; plan y goes forward.
    const z = (.5 - n(s, 'y', .5)) * n(light, 'depth');
    return [(n(light, 'x') + x * Math.cos(angle) - z * Math.sin(angle)) / 100,
      (n(level, 'elevation') + n(light, 'elevation') + n(s, 'z', .8) * n(light, 'height')) / 100,
      (n(light, 'y') + x * Math.sin(angle) + z * Math.cos(angle)) / 100];
  });
}

// Partition straight walls into rectangles around intersecting door/window openings.
export function wallCells(w, openings, height, endHeight = height, splitAt = Infinity, floorDepth = 0) {
  const dx = n(w, 'xEnd') - n(w, 'xStart'), dz = n(w, 'yEnd') - n(w, 'yStart');
  const length = Math.hypot(dx, dz), holes = [];
  if (!length) return { cells: [], length, angle: 0 };
  for (const d of openings) {
    const px = n(d, 'x') - n(w, 'xStart'), pz = n(d, 'y') - n(w, 'yStart');
    const along = (px * dx + pz * dz) / length;
    const across = Math.abs(px * dz - pz * dx) / length;
    const align = Math.abs(Math.cos(n(d, 'angle') - Math.atan2(dz, dx)));
    if (align < .94 || across > n(w, 'thickness') / 2 + n(d, 'depth') / 2 + 1) continue;
    const a = Math.max(0, along - n(d, 'width') / 2), b = Math.min(length, along + n(d, 'width') / 2);
    if (b > a) holes.push({ a, b, low: n(d, 'elevation'), high: n(d, 'elevation') + n(d, 'height') });
  }
  const maxHeight = Math.max(height, endHeight);
  const heightBreaks = [splitAt, ...holes.flatMap(h => [h.low, h.high])]
    .map(y => Math.max(0, Math.min(maxHeight, y)));
  const ys = [...new Set([floorDepth ? -floorDepth : 0, maxHeight, ...heightBreaks])].sort((a, b) => a - b);
  const slope = endHeight - height;
  const slopeBreaks = slope === 0 ? [] : ys.map(y => (y - height) * length / slope)
    .filter(x => x > 0 && x < length);
  const xs = [...new Set([0, length, ...slopeBreaks, ...holes.flatMap(h => [h.a, h.b])])].sort((a, b) => a - b);
  const cells = [];
  for (let i=1; i<xs.length; i++) for (let j=1; j<ys.length; j++) {
    const x = (xs[i-1]+xs[i])/2, y = (ys[j-1]+ys[j])/2;
    if (ys[j] - ys[j-1] < .01 || holes.some(h => x > h.a && x < h.b && y > h.low && y < h.high)) continue;
    const start = xs[i - 1], end = xs[i], low = ys[j - 1], high = ys[j];
    const topStart = Math.max(low, Math.min(high, height + slope * start / length));
    const topEnd = Math.max(low, Math.min(high, height + slope * end / length));
    if (Math.max(topStart, topEnd) - low > .01) cells.push({ start, end, low, high, topStart, topEnd });
  }
  return { cells, length, angle: Math.atan2(dz, dx) };
}

function buildWallCell(footprint, cell, base, materials, textured) {
  const outline = sliceWallFootprint(footprint, cell.start, cell.end);
  if (outline.length < 3) return null;
  const bottom = [], top = [];
  for (const point of outline) {
    const along = point[0];
    const [x, z] = wallPlanPoint(footprint, point);
    const t = T.MathUtils.clamp((along - cell.start) / (cell.end - cell.start), 0, 1);
    const height = T.MathUtils.lerp(cell.topStart, cell.topEnd, t);
    bottom.push([x, cell.low, z, along]);
    top.push([x, height, z, along]);
  }
  const positions = [], texturePoints = [], surfaces = [];
  function triangle(a, b, c, material) {
    surfaces.push(material);
    for (const [x, y, z, along] of [a, b, c]) {
      positions.push(x / 100, base + y / 100, z / 100);
      texturePoints.push([along, y]);
    }
  }

  for (let i = 1; i < outline.length - 1; i++) {
    triangle(bottom[0], bottom[i], bottom[i + 1], materials.cap);
    triangle(top[0], top[i + 1], top[i], materials.cap);
  }
  for (let i = 0; i < outline.length; i++) {
    const j = (i + 1) % outline.length;
    const across = outline[i][1];
    const material = Math.abs(across - outline[j][1]) > 1e-5 ? materials.cap
      : Math.abs(across + footprint.halfWidth) < 1e-5 ? materials.left
      : Math.abs(across - footprint.halfWidth) < 1e-5 ? materials.right : materials.cap;
    triangle(bottom[i], top[i], top[j], material);
    triangle(bottom[i], top[j], bottom[j], material);
  }

  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  return paint(geometry, index => {
    const material = surfaces[index / 3];
    if (!textured || material.texture?.layer == null) return { tint: material.tint, shininess: material.shininess, receiver: material.receiver };
    return {
      tint: white,
      shininess: material.shininess,
      receiver: material.receiver,
      coordinates: vertex => {
        const [along, height] = texturePoints[vertex];
        return materialCoordinates(material.texture, material === materials.left ? along : footprint.length - along, height);
      },
    };
  });
}

// Sweet Home 3D applies local pitch and roll after scaling, then places the
// rotated bounds on the item's elevation before applying its plan angle.
// A replacement shade can keep the original model's placement bounds.
function placeFurniture(geometry, item, elevation, reference = geometry) {
  const pitch = -n(item, 'pitch'), roll = -n(item, 'roll');
  geometry.rotateX(pitch);
  geometry.rotateZ(roll);
  if (reference !== geometry) {
    reference.rotateX(pitch);
    reference.rotateZ(roll);
  }
  reference.computeBoundingBox();
  const bounds = reference.boundingBox;
  const center = bounds.getCenter(new T.Vector3());
  geometry.translate(-center.x, -bounds.min.y, -center.z);
  geometry.rotateY(-n(item, 'angle'));
  geometry.translate(n(item, 'x') / 100, elevation, n(item, 'y') / 100);
}

function removeHiddenFaces(geometry, visible) {
  const result = new T.BufferGeometry();
  for (const [name, attribute] of Object.entries(geometry.attributes)) {
    const stride = attribute.itemSize * 3;
    const data = new Float32Array(visible.length * stride);
    visible.forEach((face, i) => {
      data.set(attribute.array.subarray(face * stride, (face + 1) * stride), i * stride);
    });
    result.setAttribute(name, new T.BufferAttribute(data, attribute.itemSize));
  }
  geometry.dispose();
  return result;
}

// Move only the leaf triangles in the original, scaled model frame.
function moveDoorLeaf(geometry, item, model) {
  const motion = item.motion;
  if (!motion) return;
  const { position, uvLayer } = geometry.attributes;
  const width = n(item, 'width') / 100, depth = n(item, 'depth') / 100;
  const height = n(item, 'height') / 100;
  const mirrored = item.modelMirrored === 'true' ? -1 : 1;
  if (motion.rail_group) {
    const travel = motion.slide_cm * mirrored / 100;
    for (const face of model.railFaces[motion.rail_group]) {
      for (let j = face * 3; j < face * 3 + 3; j++) position.setX(j, position.getX(j) + travel);
    }
    return;
  }
  const cos = Math.cos(motion.angle), sin = Math.sin(motion.angle);
  const fixed = new Set(motion.fixed);
  const hinged = motion.hinge_group ? new Set(model.hingeFaces?.[motion.hinge_group]) : null;
  const pivotZ = (motion.depth - .5) * depth;
  for (let i = 0; i < position.count; i += 3) {
    if (hinged ? !hinged.has(i / 3) : fixed.has(model.materials[i / 3])) continue;
    const side = (position.getX(i) + position.getX(i + 1) + position.getX(i + 2)) * mirrored < 0 ? -1 : 1;
    const pivot = motion.track ? motion.height * height
      : (motion.double ? side * motion.hinge : motion.hinge - .5) * width;
    for (let j = i; j < i + 3; j++) {
      const z = position.getZ(j) - pivotZ;
      if (motion.track) {
        const y = position.getY(j) - pivot;
        position.setY(j, pivot + y * cos - z * sin);
        position.setZ(j, pivotZ + y * sin + z * cos);
        // Keep the raised panel in the lighting BVH like a ceiling.
        uvLayer.setW(j, 1);
      } else {
        const x = position.getX(j) * mirrored - pivot;
        const swing = motion.double ? -side * sin : sin;
        position.setX(j, (pivot + x * cos - z * swing) * mirrored);
        position.setZ(j, pivotZ + x * swing + z * cos);
      }
    }
  }
}

export function buildFloor(scene, levelId, {
  textured = true, architecture = true, excludeFurniture, includeFurniture, receiverOffset = 0, compact = false,
  floorDepth = 0,
} = {}) {
  const level = scene.levels.find(l => l.id === levelId);
  if (!level) throw new Error(`Unknown floor ${levelId}`);
  const base = n(level, 'elevation') / 100, geometries = [];
  const rooms = scene.rooms.filter(room => room.level === levelId);
  const walls = scene.walls.filter(wall => wall.level === levelId);
  const items = scene.furniture.filter(item => item.level === levelId);
  // Reserve IDs from the full floor so the desktop geometry and both poses
  // of each independently baked door refer to the same receiving surfaces.
  const firstWall = 1 + 2 * rooms.length;
  const firstItem = firstWall + 3 * walls.length;
  const slab = scene.floorSlabs?.[levelId];
  const stairOpenings = floorDepth > 0 ? scene.stairSlabOpenings?.[levelId] ?? [] : [];
  const slabReceiver = firstItem + items.length;
  const slabRegions = stairOpenings.map((footprint, index) => ({
    receiver: slabReceiver + index + 1,
    planes: footprint.map(([x0, z0], corner) => {
      const [x1, z1] = footprint[(corner + 1) % footprint.length];
      const dx = (x1 - x0) / 100, dz = (z1 - z0) / 100;
      return [ -dz, 0, dx, (dz * x0 - dx * z0) / 100 ];
    }),
  }));
  const hasSlabSurfaces = Boolean(slab?.length || floorDepth > 0);
  // Both portions keep the staircase's original display floor. Only the
  // cache lookup separates the riser on the two sides of the landing.
  const stairReceivers = new Map();
  const doorReceivers = new Map();
  let lastReceiver = slabReceiver + slabRegions.length - (hasSlabSurfaces ? 0 : 1);
  for (const item of items) {
    const elevation = scene.stairLandingElevations?.[item.id];
    if (elevation != null && !item.incomingStair && scene.models[item.model]?.indices?.length) {
      stairReceivers.set(item, { elevation, receiver: ++lastReceiver });
    }
    if (item.kind === 'doorOrWindow' && item.separateClosedDoorLightSides && !item.motion
        && scene.models[item.model]?.indices?.length) {
      doorReceivers.set(item, ++lastReceiver);
    }
  }
  const receiverEnd = receiverOffset + lastReceiver;
  if (receiverEnd > MAX_PHOTON_SURFACES) {
    throw new Error('The scene has too many photon receiving surfaces.');
  }
  const fixtureTags = lightFixtureTags(scene);
  const planShape = ([outline, ...holes]) => {
    const points = ring => ring.map(([x, z]) => new T.Vector2(x / 100, -z / 100));
    const shape = new T.Shape(points(outline));
    shape.holes = holes.map(hole => new T.Path(points(hole)));
    return shape;
  };
  for (const [index, room] of (architecture ? rooms : []).entries()) {
    if (room.points.length < 3) continue;
    if (room.ceilingVisible !== 'false') {
      for (const polygon of room.ceilingShapes ?? [[room.points]]) {
        const ceiling = new T.ShapeGeometry(planShape(polygon));
        ceiling.rotateX(-Math.PI / 2);
        ceiling.translate(0, base + n(level, 'height', 250) / 100, 0);
        geometries.push(paint(ceiling, () => ({ tint: white }), 1, 2 + 2 * index));
      }
    }
    if (room.floorVisible === 'false') continue;
    const shapes = (room.floorShapes ?? [[room.points, ...(room.holes ?? [])]]).map(planShape);
    // The finished floor covers the structural slab and door sills. Give it
    // 1 mm of separation so the three surfaces cannot compete at thresholds.
    const finishElevation = floorDepth > 0 ? base + .001 : base;
    const g = new T.ShapeGeometry(shapes); g.rotateX(-Math.PI/2); g.translate(0,finishElevation,0);
    const wood = /cherry|wood|oak/i.test(room.floorTexture?.name ?? '');
    const texture = textured ? room.floorTexture : null;
    const tint = texture?.layer != null ? white : color(room.floorColor, wood ? '#855f40' : '#929a9f');
    const flat = g.toNonIndexed();
    g.dispose();
    const shapeGeometryPosition = flat.attributes.position;
    geometries.push(paint(flat, () => ({
      tint,
      shininess: shine(room, 'floorShininess'),
      coordinates: texture?.layer != null
        ? j => floorCoordinates(texture, shapeGeometryPosition.getX(j) * 100, -shapeGeometryPosition.getZ(j) * 100)
        : undefined,
    }), 0, 1 + 2 * index));
  }
  if (architecture && floorDepth > 0 && slab?.length) {
    const edges = buildSlabEdges(slab, base, floorDepth, slabReceiver);
    geometries.push(partitionPhotonReceivers(edges, slabRegions));
  }
  const openings = items.filter(f => f.kind === 'doorOrWindow').map(f => f.wallOpening ?? f);
  const wallReceivers = new Map(walls.map((wall, index) => [wall, firstWall + 3 * index]));
  for (const footprint of architecture ? wallFootprints(walls) : []) {
    const wall = footprint.wall;
    const receiver = wallReceivers.get(wall);
    const height = n(wall, 'height', n(level, 'height'));
    const { cells } = wallCells(wall, openings, height, n(wall, 'heightAtEnd', height),
      floorDepth > 0 ? 0 : Infinity, floorDepth);
    const materials = {
      left: { texture: wall.leftSideTexture, tint: color(wall.leftSideColor, '#d7d3ca'),
        shininess: shine(wall, 'leftSideShininess'), receiver },
      right: { texture: wall.rightSideTexture, tint: color(wall.rightSideColor, '#d7d3ca'),
        shininess: shine(wall, 'rightSideShininess'), receiver: receiver + 1 },
      cap: { tint: color(wall.topColor, '#c7c3ba'), receiver: receiver + 2 },
    };
    for (const cell of cells) {
      if (cell.end - cell.start < .01) continue;
      // The wall portion inside the floor assembly belongs to the slab.
      // Its underside may meet the ceiling below in the same plane.
      const faces = cell.low < 0 ? {
        left: { ...materials.left, receiver: slabReceiver },
        right: { ...materials.right, receiver: slabReceiver },
        cap: { ...materials.cap, receiver: slabReceiver },
      } : materials;
      const geometry = buildWallCell(footprint, cell, base, faces, textured);
      if (geometry) geometries.push(cell.low < 0 ? partitionPhotonReceivers(geometry, slabRegions) : geometry);
    }
  }
  for (const [index, f] of items.entries()) {
    if (excludeFurniture?.has(f.id) || (includeFurniture && !includeFurniture.has(f.id))) continue;
    const receiver = firstItem + index;
    const model = scene.models[f.model];
    const isLiveShade = f.shadeSlot != null;
    if (!model && !isLiveShade) continue;
    const surfaceTag = f.ceilingDetail ? 1 : fixtureTags.get(f.id) ?? 0;
    const elevation = base + n(f,'elevation')/100, height = n(f,'height')/100;
    if (isLiveShade || model.proxy) {
      const box = new T.BoxGeometry(n(f, 'width') / 100, height, n(f, 'depth') / 100);
      const tag = isLiveShade ? SHADE_TAG + f.shadeSlot : surfaceTag;
      placeFurniture(box, f, elevation);
      geometries.push(paint(box, () => ({ tint: color(f.color, isLiveShade ? '#eae5db' : '#737d86') }), tag, receiver));
      continue;
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(model.vertices,3));
    g.setIndex(model.indices);
    if (f.modelRotation) {
      const r = f.modelRotation.split(/\s+/).map(Number);
      g.applyMatrix4(new T.Matrix4().set(r[0],r[1],r[2],0,r[3],r[4],r[5],0,r[6],r[7],r[8],0,0,0,0,1));
    }
    g.computeBoundingBox(); const bounds = g.boundingBox;
    const size = bounds.getSize(new T.Vector3()), center = bounds.getCenter(new T.Vector3());
    g.translate(-center.x,-bounds.min.y,-center.z);
    g.scale((f.modelMirrored === 'true' ? -1 : 1) * n(f,'width')/100/Math.max(size.x,1e-6),height/Math.max(size.y,1e-6),n(f,'depth')/100/Math.max(size.z,1e-6));
    const flat = g.toNonIndexed();
    const glass = new Set(model.glassMaterials);
    const panes = new Set(model.paneFaces);
    const hidden = new Set(Object.entries(f.overrides ?? {}).filter(([, material]) =>
      material.color?.length === 8 && material.color.startsWith('00')).map(([name]) => name));
    const hasHiddenFaces = glass.size || panes.size || hidden.size;
    const visible = hasHiddenFaces ? model.materials.flatMap((name, i) =>
      glass.has(name) || panes.has(i) || hidden.has(name) ? [] : [i]) : null;
    if (visible?.length === 0) {
      g.dispose();
      flat.dispose();
      continue;
    }
    const p = flat.attributes.position;
    const width = n(f, 'width'), depth = n(f, 'depth');
    const materialCache = new Map();
    const furniture = paint(flat, i => {
      const name = model.materials[i / 3];
      if (!materialCache.has(name)) {
        const override = f.overrides?.[name];
        const texture = f.texture ?? override?.texture;
        const solid = f.color ?? override?.color;
        const rgb = model.colors[name];
        const tint = solid ? color(solid, '#a5a4a0')
          : rgb ? new T.Color().setRGB(...rgb, T.SRGBColorSpace) : new T.Color('#a5a4a0');
        const shininess = f.useMaterialShininess && override ? shine(override, 'shininess') : 0;
        materialCache.set(name, { texture, tint, shininess, map: solid ? null : model.maps?.[name] });
      }
      const { texture, tint, shininess, map } = materialCache.get(name);
      if (!textured || (!texture && map == null)) return { tint, shininess };
      const sourceUV = model.uvIndices?.slice(i, i + 3);
      const useUV = sourceUV?.length === 3 && sourceUV.every(index => index >= 0);
      if (!texture && !useUV) return { tint, shininess };
      return {
        tint: white,
        shininess,
        coordinates: j => {
          if (useUV) {
            const index = sourceUV[j - i] * 2;
            const u = model.uvs[index], v = model.uvs[index + 1];
            if (texture) return materialCoordinates(texture, u, v, false);
            const [sx, sy] = map.uvScale ?? [1, 1];
            const [ox, oy] = map.uvOffset ?? [0, 0];
            return materialCoordinates(map, u * sx + ox, v * sy + oy, false);
          }
          const localX = p.getX(j) * (f.modelMirrored === 'true' ? -100 : 100) + width / 2;
          const localY = (p.getY(j) - p.getZ(j)) * 100 + depth / 2;
          return materialCoordinates(texture, localX, localY);
        },
      };
    }, surfaceTag, receiver);
    if (f.motion) {
      // The unposed box is already centered in X/Z and spans [0, height] in
      // Y. Anchor the pose at that same origin throughout the motion.
      moveDoorLeaf(furniture, f, model);
      furniture.rotateY(-n(f, 'angle'));
      furniture.translate(n(f, 'x') / 100, elevation, n(f, 'y') / 100);
    } else placeFurniture(furniture, f, elevation, model.keepModelFrame ? g : furniture);
    g.dispose();
    const rendered = visible ? removeHiddenFaces(furniture, visible) : furniture;
    const partition = stairReceivers.get(f);
    const doorReceiver = doorReceivers.get(f);
    if (doorReceiver != null) {
      // A thin closed door can share a photon cell across both faces, even
      // though the surface on the opposite side cannot see those reflections.
      const angle = n(f, 'angle');
      const dx = -Math.sin(angle), dz = Math.cos(angle);
      const offset = -(dx * n(f, 'x') + dz * n(f, 'y')) / 100;
      geometries.push(partitionPhotonReceivers(rendered, [{
        receiver: doorReceiver, planes: [[dx, 0, dz, offset]],
      }]));
    } else {
      geometries.push(partition ? partitionPhotonReceivers(rendered, [{
        receiver: partition.receiver, planes: [[0, 1, 0, -Math.fround(partition.elevation)]],
      }]) : rendered);
    }
  }
  if (!geometries.length) throw new Error('No geometry on this floor');
  if (compact) {
    // Share matching corners without merging edges with different finishes,
    // UVs, fixture tags or photon receivers.
    for (let i = 0; i < geometries.length; i++) {
      const geometry = geometries[i];
      geometries[i] = mergeVertices(geometry, 1e-6);
      geometry.dispose();
    }
  }
  const merged = mergeGeometries(geometries); geometries.forEach(g => g.dispose());
  if (receiverOffset) {
    const receivers = merged.attributes.photonSurface.array;
    for (let i = 0; i < receivers.length; i++) receivers[i] += receiverOffset;
  }
  merged.computeBoundingBox();
  merged.userData.floorElevation = base;
  merged.userData.receiverEnd = receiverEnd;
  return merged;
}

export function buildStackGeometry(scene, floorIds, options) {
  const parts = [];
  const floors = new Map();
  let receiverOffset = 0;
  let lower;
  try {
    for (const id of floorIds) {
      const level = scene.levels.find(level => level.id === id);
      const thickness = lower ? Math.max(0, n(level, 'floorThickness')) : 0;
      const gap = lower ? n(level, 'elevation') - n(lower, 'elevation') - n(lower, 'height') : 0;
      // Continue each upper wall through its floor assembly. Close small
      // vertical seams where the lower ceiling sits below the slab.
      const offset = gap - thickness;
      const floorDepth = thickness > 0 && gap > 0 && offset > -1 && offset <= ARCHITECTURAL_JOIN_DISTANCE
        ? gap : thickness;
      const floor = buildFloor(scene, id, { ...options, receiverOffset, compact: true, floorDepth });
      parts.push(floor);
      const { receiverEnd, floorElevation } = floor.userData;
      floors.set(id, { receiverOffset, receiverEnd, floorElevation, bounds: floor.boundingBox });
      receiverOffset = receiverEnd;
      lower = level;
    }
    const geometry = mergeGeometries(parts);
    geometry.computeBoundingBox();
    geometry.userData.floors = floors;
    return geometry;
  } finally {
    parts.forEach(part => part.dispose());
  }
}
