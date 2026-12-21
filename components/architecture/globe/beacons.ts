import {
  AdditiveBlending,
  CanvasTexture,
  CircleGeometry,
  CylinderGeometry,
  DoubleSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  Vector3,
} from 'three'

// =============================================================================
// Region beacons for the Regions view: a straight beam of light standing up from each region,
// like a beacon in a block-building game. A bright core, a soft glow around it that fades out
// toward the top, and a small glowing pool on the ground. Beams are built one unit tall and
// stretched to their height, so they share one set of shapes and materials.
// =============================================================================

type Shared = {
  core: CylinderGeometry
  glow: CylinderGeometry
  pool: CircleGeometry
  coreMat: MeshBasicMaterial
  glowMat: MeshBasicMaterial
  poolMat: MeshBasicMaterial
}

let shared: Shared | null = null

/** Canvas texture that fades along one axis (or from the centre, for the pool) */
function fadeTexture(kind: 'up' | 'radial'): CanvasTexture {
  const c = document.createElement('canvas')
  c.width = kind === 'up' ? 4 : 64
  c.height = 64
  const g = c.getContext('2d')!
  const grad = kind === 'up'
    ? g.createLinearGradient(0, 64, 0, 0) // canvas bottom is the base of the beam
    : g.createRadialGradient(32, 32, 0, 32, 32, 32)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(kind === 'up' ? 0.55 : 0.35, 'rgba(255,255,255,0.45)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, c.width, c.height)
  return new CanvasTexture(c)
}

function getShared(R: number): Shared {
  if (shared) return shared
  const up = fadeTexture('up')
  const radial = fadeTexture('radial')
  // Unit-tall cylinders with their base at y = 0
  const core = new CylinderGeometry(R * 0.0045, R * 0.0045, 1, 8, 1, true)
  core.translate(0, 0.5, 0)
  const glow = new CylinderGeometry(R * 0.006, R * 0.016, 1, 20, 1, true)
  glow.translate(0, 0.5, 0)
  const pool = new CircleGeometry(R * 0.05, 32)
  pool.rotateX(-Math.PI / 2) // lie flat on the ground, facing out
  const common = { transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide } as const
  shared = {
    core, glow, pool,
    coreMat: new MeshBasicMaterial({ ...common, color: 0xfff4d6, alphaMap: up, opacity: 1 }),
    glowMat: new MeshBasicMaterial({ ...common, color: 0xe7b55a, alphaMap: up, opacity: 0.7 }),
    poolMat: new MeshBasicMaterial({ ...common, color: 0xf0c46a, alphaMap: radial, opacity: 0.9 }),
  }
  return shared
}

/** Materials, so the scene loop can make the beams breathe softly */
export function beaconMaterials(): Shared | null {
  return shared
}

/** Beam height in globe radii for a region with this many connections (stays well inside the arcs' room) */
export function beaconHeight(count: number): number {
  return 0.22 + Math.min(0.38, count * 0.018)
}

const UP = new Vector3(0, 1, 0)
const tmp = new Vector3()

export function makeBeacon(R: number): Group {
  const s = getShared(R)
  const group = new Group()
  const beam = new Group()
  beam.add(new Mesh(s.glow, s.glowMat), new Mesh(s.core, s.coreMat))
  beam.name = 'beam'
  group.add(beam, new Mesh(s.pool, s.poolMat))
  return group
}

/** Stand the beacon on the globe at (x, y, z) and stretch its beam to the given height */
export function placeBeacon(obj: Group, pos: { x: number; y: number; z: number }, R: number, height: number) {
  obj.position.set(pos.x, pos.y, pos.z)
  obj.quaternion.setFromUnitVectors(UP, tmp.set(pos.x, pos.y, pos.z).normalize())
  const beam = obj.getObjectByName('beam')
  if (beam) beam.scale.set(1, height * R, 1)
}
