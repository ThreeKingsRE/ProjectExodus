import {
  AdditiveBlending,
  CanvasTexture,
  CircleGeometry,
  Color,
  CylinderGeometry,
  DoubleSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  ShaderMaterial,
  Vector3,
} from 'three'

// =============================================================================
// Region beacons for the Regions view: a straight beam of light standing up from each region,
// like a beacon in a block-building game, drawn as frosted glass to match the panels around it.
//
// Each beam is a clear glass tube (bright at its edges, see-through in the middle) with a faint
// light inside, both fading away softly toward the top so the beam melts into the sky instead of
// ending in a hard tip. A frosted pool of light sits where it meets the ground. Beams are built one
// unit tall and stretched to their height, so every beacon shares one set of shapes and materials.
// =============================================================================

const vertex = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vView = normalize(-mv.xyz);
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mv;
  }
`

// uEdge: how much the glass edges light up; uFill: light across the face; uFade: how quickly it fades upward
const fragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uEdge;
  uniform float uFill;
  uniform float uFade;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    float facing = abs(dot(normalize(vNormal), normalize(vView)));
    float edge = pow(1.0 - facing, 1.8);
    // Soft rise from the ground, then a long, gentle fade into nothing at the top
    float up = smoothstep(0.0, 0.05, vUv.y) * pow(1.0 - vUv.y, uFade);
    float a = (uFill + uEdge * edge) * up * uOpacity;
    gl_FragColor = vec4(uColor, a);
  }
`

function beamMaterial(color: number, edge: number, fill: number, fade: number, opacity: number) {
  return new ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms: {
      uColor: { value: new Color(color) },
      uOpacity: { value: opacity },
      uEdge: { value: edge },
      uFill: { value: fill },
      uFade: { value: fade },
    },
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    side: DoubleSide,
  })
}

type Shared = {
  core: CylinderGeometry
  glass: CylinderGeometry
  pool: CircleGeometry
  coreMat: ShaderMaterial
  glassMat: ShaderMaterial
  poolMat: MeshBasicMaterial
}

let shared: Shared | null = null

function poolTexture(): CanvasTexture {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d')!
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  grad.addColorStop(0, 'rgba(255,255,255,0.9)')
  grad.addColorStop(0.3, 'rgba(255,255,255,0.35)')
  grad.addColorStop(0.62, 'rgba(255,255,255,0.12)')
  // a faint frosted rim, like the edge of a glass coaster
  grad.addColorStop(0.8, 'rgba(255,255,255,0.22)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 64, 64)
  return new CanvasTexture(c)
}

function getShared(R: number): Shared {
  if (shared) return shared
  // Unit-tall tubes with their base at y = 0
  const core = new CylinderGeometry(R * 0.0028, R * 0.0045, 1, 10, 1, true)
  core.translate(0, 0.5, 0)
  const glass = new CylinderGeometry(R * 0.011, R * 0.019, 1, 28, 1, true)
  glass.translate(0, 0.5, 0)
  const pool = new CircleGeometry(R * 0.05, 40)
  pool.rotateX(-Math.PI / 2) // lie flat on the ground, facing out
  shared = {
    core, glass, pool,
    // faint warm light inside, gone well before the top
    coreMat: beamMaterial(0xfff1d6, 0.0, 0.55, 3.2, 1),
    // clear glass tube: cool white edges, almost nothing across the middle
    glassMat: beamMaterial(0xe6eeff, 0.6, 0.05, 2.2, 0.8),
    poolMat: new MeshBasicMaterial({
      color: 0xeef3ff, alphaMap: poolTexture(), transparent: true, opacity: 0.6,
      depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
    }),
  }
  return shared
}

/** Set how bright the beacons are (0..1), so the scene loop can make them breathe softly */
export function setBeaconGlow(k: number) {
  if (!shared) return
  shared.glassMat.uniforms.uOpacity.value = 0.65 + 0.3 * k
  shared.coreMat.uniforms.uOpacity.value = 0.8 + 0.2 * k
  shared.poolMat.opacity = 0.45 + 0.25 * k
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
  beam.add(new Mesh(s.glass, s.glassMat), new Mesh(s.core, s.coreMat))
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
