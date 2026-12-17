/**
 * Math for the night sky behind the site.
 *
 * Star positions are real: the catalogue in public/sky/stars.json is placed
 * for the viewer's location and the current time, so what you see is the sky
 * over Rochester (or wherever the visitor has shared their location) right now.
 * The Milky Way is drawn along the real galactic plane, brightest toward the
 * galactic centre, with the dust lanes and star clouds made procedurally.
 */

export const ROCHESTER = { latitude: 43.1566, longitude: -77.6088 }

const DEG = Math.PI / 180

export type Vec3 = [number, number, number]
export type Mat3 = [number, number, number, number, number, number, number, number, number]

/** J2000 equatorial -> galactic rotation (rows). */
const EQ_TO_GAL: Mat3 = [
  -0.0548755604, -0.8734370902, -0.4838350155,
  0.4941094279, -0.44482963, 0.7469822445,
  -0.867666149, -0.1980763734, 0.4559837762,
]

export function mul(m: Mat3, v: Vec3): Vec3 {
  return [
    m[0] * v[0] + m[1] * v[1] + m[2] * v[2],
    m[3] * v[0] + m[4] * v[1] + m[5] * v[2],
    m[6] * v[0] + m[7] * v[1] + m[8] * v[2],
  ]
}

function transpose(m: Mat3): Mat3 {
  return [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]]
}

function matMul(a: Mat3, b: Mat3): Mat3 {
  const r = new Array(9).fill(0) as Mat3
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++)
      r[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]
  return r
}

export function equatorialVector(raDeg: number, decDeg: number): Vec3 {
  const ra = raDeg * DEG
  const dec = decDeg * DEG
  const c = Math.cos(dec)
  return [c * Math.cos(ra), c * Math.sin(ra), Math.sin(dec)]
}

/** Local sidereal time in radians. */
export function localSiderealTime(date: Date, longitudeDeg: number): number {
  const jd = date.getTime() / 86400000 + 2440587.5
  const gmst = 280.46061837 + 360.98564736629 * (jd - 2451545)
  return ((((gmst + longitudeDeg) % 360) + 360) % 360) * DEG
}

/** Matrix taking an equatorial unit vector to local (east, north, up). */
export function equatorialToLocal(date: Date, latitudeDeg: number, longitudeDeg: number): Mat3 {
  const L = localSiderealTime(date, longitudeDeg)
  const p = latitudeDeg * DEG
  const sL = Math.sin(L), cL = Math.cos(L), sp = Math.sin(p), cp = Math.cos(p)
  return [
    -sL, cL, 0,
    -sp * cL, -sp * sL, cp,
    cp * cL, cp * sL, sp,
  ]
}

/** Matrix taking a local (east, north, up) vector to galactic coordinates. */
export function localToGalactic(eqToLocal: Mat3): Mat3 {
  return matMul(EQ_TO_GAL, transpose(eqToLocal))
}

/** Matrix taking a galactic vector to an equatorial vector. */
export const GAL_TO_EQ: Mat3 = transpose(EQ_TO_GAL)

export interface Camera {
  right: Vec3
  up: Vec3
  forward: Vec3
  scale: number
  cx: number
  cy: number
}

/**
 * A camera looking toward `azimuthDeg` (0 = north, 90 = east), tilted up so
 * the horizon sits at the bottom edge of a `width` x `height` view.
 */
export function makeCamera(width: number, height: number, azimuthDeg: number, horizonY = 1): Camera {
  const half = Math.hypot(width, height) / 2
  const scale = half / (2 * Math.tan((62 * DEG) / 2))
  const cx = width / 2
  const cy = height / 2
  const drop = (height * horizonY - cy) / scale
  const tilt = 2 * Math.atan(drop / 2)
  const A = azimuthDeg * DEG
  const ca = Math.cos(tilt), sa = Math.sin(tilt)
  const forward: Vec3 = [Math.sin(A) * ca, Math.cos(A) * ca, sa]
  const right: Vec3 = [Math.cos(A), -Math.sin(A), 0]
  const up: Vec3 = [
    right[1] * forward[2] - right[2] * forward[1],
    right[2] * forward[0] - right[0] * forward[2],
    right[0] * forward[1] - right[1] * forward[0],
  ]
  return { right, up, forward, scale, cx, cy }
}

/** Stereographic projection of a local unit vector. Returns null when behind the viewer. */
export function project(cam: Camera, v: Vec3, out: { x: number; y: number }): boolean {
  const z = v[0] * cam.forward[0] + v[1] * cam.forward[1] + v[2] * cam.forward[2]
  if (z < -0.2) return false
  const x = v[0] * cam.right[0] + v[1] * cam.right[1] + v[2] * cam.right[2]
  const y = v[0] * cam.up[0] + v[1] * cam.up[1] + v[2] * cam.up[2]
  const k = 2 / (1 + z)
  out.x = cam.cx + x * k * cam.scale
  out.y = cam.cy - y * k * cam.scale
  return true
}

/** Inverse of `project`: screen point to local unit vector. */
export function unproject(cam: Camera, sx: number, sy: number, out: Vec3): void {
  const X = (sx - cam.cx) / cam.scale
  const Y = (cam.cy - sy) / cam.scale
  const r2 = X * X + Y * Y
  const z = (4 - r2) / (4 + r2)
  const k = (1 + z) / 2
  const x = X * k
  const y = Y * k
  out[0] = x * cam.right[0] + y * cam.up[0] + z * cam.forward[0]
  out[1] = x * cam.right[1] + y * cam.up[1] + z * cam.forward[1]
  out[2] = x * cam.right[2] + y * cam.up[2] + z * cam.forward[2]
}

// ---------------------------------------------------------------------------
// Noise (seeded, deterministic so the Milky Way looks the same on every visit)

function hash3(x: number, y: number, z: number): number {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1440662683)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  h ^= h >>> 16
  return (h >>> 0) / 4294967295
}

function noise3(x: number, y: number, z: number): number {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z)
  const xf = x - xi, yf = y - yi, zf = z - zi
  const u = xf * xf * (3 - 2 * xf)
  const v = yf * yf * (3 - 2 * yf)
  const w = zf * zf * (3 - 2 * zf)
  const a = hash3(xi, yi, zi), b = hash3(xi + 1, yi, zi)
  const c = hash3(xi, yi + 1, zi), d = hash3(xi + 1, yi + 1, zi)
  const e = hash3(xi, yi, zi + 1), f = hash3(xi + 1, yi, zi + 1)
  const g = hash3(xi, yi + 1, zi + 1), h = hash3(xi + 1, yi + 1, zi + 1)
  const x1 = a + (b - a) * u, x2 = c + (d - c) * u
  const x3 = e + (f - e) * u, x4 = g + (h - g) * u
  const y1 = x1 + (x2 - x1) * v, y2 = x3 + (x4 - x3) * v
  return y1 + (y2 - y1) * w
}

function fbm(x: number, y: number, z: number, octaves: number): number {
  let sum = 0, amp = 0.5, norm = 0
  for (let i = 0; i < octaves; i++) {
    sum += amp * noise3(x, y, z)
    norm += amp
    x *= 2.07; y *= 2.07; z *= 2.07
    amp *= 0.5
  }
  return sum / norm
}

function gauss(x: number, mu: number, sigma: number): number {
  const d = (x - mu) / sigma
  return Math.exp(-0.5 * d * d)
}

function wrapDeg(d: number): number {
  return ((((d + 180) % 360) + 360) % 360) - 180
}

/** Smooth brightness of the galactic band with no clumps, used to pick where to look. */
export function milkyWayBase(g: Vec3): number {
  const b = Math.asin(Math.max(-1, Math.min(1, g[2]))) / DEG
  const l = wrapDeg(Math.atan2(g[1], g[0]) / DEG)
  const profile =
    0.3 + 0.7 * gauss(l, 0, 50) + 0.4 * gauss(l, 75, 14) + 0.25 * gauss(l, 28, 10) +
    0.28 * gauss(l, -73, 20) + 0.12 * gauss(Math.abs(l), 140, 25)
  const width = 3.6 + 4 * gauss(l, 0, 35)
  return profile * (gauss(b, 0, width) + 0.22 * gauss(b, 0, width * 2.4)) + 0.8 * gauss(l, 0, 14) * gauss(b, -1, 7)
}

/**
 * Milky Way colour and brightness at a galactic direction. Writes r, g, b
 * (0..1) into `out` and returns the brightness.
 */
export function milkyWay(g: Vec3, out: Vec3): number {
  const b = Math.asin(Math.max(-1, Math.min(1, g[2]))) / DEG
  const l = wrapDeg(Math.atan2(g[1], g[0]) / DEG)
  const base = milkyWayBase(g)
  if (base < 0.003) {
    out[0] = out[1] = out[2] = 0
    return 0
  }

  // Star clouds: soft clumps with a finer mottling on top.
  const big = fbm(g[0] * 4 + 11.3, g[1] * 4 - 4.1, g[2] * 4 + 7.7, 4)
  const fine = fbm(g[0] * 22 - 3.3, g[1] * 22 + 9.2, g[2] * 22 + 1.4, 3)
  const grain = noise3(g[0] * 70 + 1.7, g[1] * 70 - 8.1, g[2] * 70 + 4.4)
  const clouds = Math.pow(big, 2.2) * 3.2 * (0.5 + 0.8 * fine) * (0.75 + 0.5 * grain)

  // Dust: the Great Rift (Cygnus to Sagittarius) and thin dark filaments along the plane.
  const n1 = fbm(g[0] * 8 + 2.1, g[1] * 8 - 6.6, g[2] * 8 + 3.9, 5)
  const ridge = Math.pow(1 - Math.abs(2 * n1 - 1), 3)
  const n2 = fbm(g[0] * 16 - 7.3, g[1] * 16 + 2.8, g[2] * 16 - 5.1, 3)
  const riftCentre = 1 + 1.5 * Math.sin(l * DEG * 3) + (n1 - 0.5) * 4
  const riftBand = gauss(l, 30, 38) * gauss(b, riftCentre, 1.3 + 1.2 * n2)
  const filaments = gauss(b, 0, 4) * ridge * 0.85
  const dust = Math.min(0.9, riftBand * (0.25 + 0.9 * n2) + filaments)

  const I = Math.max(0, base * (0.25 + clouds) * (1 - dust))

  // Warm toward the galactic centre, cool blue-white elsewhere, faint pink nebulae.
  const warm = gauss(l, 0, 30) * gauss(b, 0, 10)
  const pink = Math.max(0, fbm(g[0] * 9 + 5.5, g[1] * 9 + 1.1, g[2] * 9 - 2.2, 3) - 0.6) * 2.5 * gauss(b, 0, 3)
  out[0] = 0.72 + 0.28 * warm + 0.25 * pink
  out[1] = 0.76 + 0.12 * warm - 0.04 * pink
  out[2] = 0.95 - 0.3 * warm + 0.05 * pink
  return I
}

// ---------------------------------------------------------------------------
// Stars

/** Approximate star colour from B-V index, toned down so it reads as natural. */
export function starColor(bv: number): [number, number, number] {
  const stops: [number, [number, number, number]][] = [
    [-0.4, [158, 186, 255]],
    [0.0, [205, 220, 255]],
    [0.3, [240, 243, 255]],
    [0.6, [255, 244, 228]],
    [1.0, [255, 226, 190]],
    [1.5, [255, 202, 150]],
    [2.0, [255, 180, 120]],
  ]
  if (bv <= stops[0][0]) return stops[0][1]
  for (let i = 1; i < stops.length; i++) {
    if (bv <= stops[i][0]) {
      const [b0, c0] = stops[i - 1]
      const [b1, c1] = stops[i]
      const t = (bv - b0) / (b1 - b0)
      return [
        Math.round(c0[0] + (c1[0] - c0[0]) * t),
        Math.round(c0[1] + (c1[1] - c0[1]) * t),
        Math.round(c0[2] + (c1[2] - c0[2]) * t),
      ]
    }
  }
  return stops[stops.length - 1][1]
}

/** Seeded random for stable faint-star scatter. */
export function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Faint stars below naked-eye catalogue limits, crowded toward the galactic
 * plane so the Milky Way has texture. Returned as equatorial unit vectors with
 * a brightness 0..1.
 */
export function makeFaintStars(count: number, seed = 7): Float32Array {
  const rand = mulberry32(seed)
  const out = new Float32Array(count * 4)
  const g: Vec3 = [0, 0, 0]
  let n = 0
  let guard = 0
  while (n < count && guard < count * 60) {
    guard++
    const z = rand() * 2 - 1
    const t = rand() * Math.PI * 2
    const r = Math.sqrt(1 - z * z)
    g[0] = r * Math.cos(t); g[1] = r * Math.sin(t); g[2] = z
    const density = 0.05 + 1.3 * Math.pow(milkyWayBase(g), 1.2)
    if (rand() > Math.min(1, density)) continue
    const eq = mul(GAL_TO_EQ, g)
    out[n * 4] = eq[0]
    out[n * 4 + 1] = eq[1]
    out[n * 4 + 2] = eq[2]
    out[n * 4 + 3] = Math.pow(rand(), 2.2)
    n++
  }
  return out.subarray(0, n * 4)
}
