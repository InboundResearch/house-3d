import { readFileSync } from 'node:fs';
import { Earcut } from 'three/src/extras/Earcut.js';

// Emit the original polygon corner indices so OBJ UVs stay attached.
const points = JSON.parse(readFileSync(0, 'utf8'));
const indices = Earcut.triangulate(points.flat(), []);
const triangles = [];
for (let i = 0; i < indices.length; i += 3) triangles.push(indices.slice(i, i + 3));
process.stdout.write(JSON.stringify(triangles));
