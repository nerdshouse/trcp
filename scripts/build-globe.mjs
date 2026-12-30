// Generates src/data/globe-dots.json: evenly spaced points that fall on land.
// Run with `npm run globe`. The site itself needs none of these packages at runtime.
import fs from 'node:fs';
import { geoContains } from 'd3-geo';
import { feature } from 'topojson-client';

const topo = JSON.parse(fs.readFileSync('node_modules/world-atlas/land-110m.json', 'utf8'));
const land = feature(topo, topo.objects.land);

const N = 26000;
const golden = Math.PI * (3 - Math.sqrt(5));
const out = [];

for (let i = 0; i < N; i++) {
  const y = 1 - (i / (N - 1)) * 2;
  const lat = (Math.asin(y) * 180) / Math.PI;
  const lon = ((((i * golden * 180) / Math.PI) % 360) + 540) % 360 - 180;
  if (lat < -60) continue; // skip Antarctica: it only adds a heavy band at the bottom
  if (geoContains(land, [lon, lat])) out.push(Math.round(lon * 10), Math.round(lat * 10));
}

fs.writeFileSync('src/data/globe-dots.json', JSON.stringify(out));
console.log(`${out.length / 2} land points`);
