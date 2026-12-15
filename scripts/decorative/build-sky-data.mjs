// Builds public/sky/stars.json from the Yale Bright Star Catalog as packaged by
// d3-celestial (https://github.com/ofrohn/d3-celestial, BSD-3-Clause,
// Copyright (c) 2015 Olaf Frohn). Usage:
//   node scripts/decorative/build-sky-data.mjs <path-to-d3-celestial-data-dir>
// Output: flat array [raDeg, decDeg, mag, bv, ...] for every star to mag 6.
import fs from 'node:fs'
import path from 'node:path'

const dir = process.argv[2]
if (!dir) {
  console.error('Pass the d3-celestial data directory (holding stars.6.json).')
  process.exit(1)
}
const src = JSON.parse(fs.readFileSync(path.join(dir, 'stars.6.json'), 'utf8'))
const rows = []
for (const f of src.features) {
  const [lon, dec] = f.geometry.coordinates
  const mag = Number(f.properties.mag)
  let bv = parseFloat(f.properties.bv)
  if (!Number.isFinite(mag) || mag > 6) continue
  if (!Number.isFinite(bv)) bv = 0.6
  const ra = (lon + 360) % 360
  rows.push([ra, dec, mag, bv])
}
rows.sort((a, b) => a[2] - b[2])
const flat = rows.flatMap(([ra, dec, mag, bv]) => [
  Math.round(ra * 100) / 100,
  Math.round(dec * 100) / 100,
  Math.round(mag * 100) / 100,
  Math.round(bv * 100) / 100,
])
const out = {
  source: 'Yale Bright Star Catalog via d3-celestial (BSD-3-Clause, (c) 2015 Olaf Frohn)',
  fields: ['raDeg', 'decDeg', 'mag', 'bv'],
  stars: flat,
}
const outPath = path.join(process.cwd(), 'public/sky/stars.json')
fs.writeFileSync(outPath, JSON.stringify(out))
console.log(`Wrote ${rows.length} stars to ${outPath} (${fs.statSync(outPath).size} bytes)`)
