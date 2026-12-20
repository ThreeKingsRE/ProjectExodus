'use client'

import { useEffect, useRef, useState } from 'react'

// =============================================================================
// Realistic globe surface
//
// Day theme   -> Blue Marble colour, relief (bump) and shiny oceans (specular)
// Night theme -> the night lights photo, with the city lights glowing on their own
//
// Textures come from the three-globe package on a public CDN, pinned to one version so browsers
// cache them for good and none of the weight lands on our own hosting. Phones and computers that
// look weak (little memory, few cores, data saver, reduced motion) get the "lite" surface: colour
// only, no relief or ocean maps and no clouds, so the page stays quick.
// =============================================================================

const IMG = 'https://unpkg.com/three-globe@2.45.1/example/img'
export const GLOBE_TEXTURES = {
  day: `${IMG}/earth-blue-marble.jpg`,
  night: `${IMG}/earth-night.jpg`,
  bump: `${IMG}/earth-topology.png`,
  water: `${IMG}/earth-water.png`,
  clouds: 'https://unpkg.com/globe.gl@2.45.1/example/clouds/clouds.png',
}

/** True when the device should get the lighter globe. */
export function preferLiteGlobe(): boolean {
  if (typeof window === 'undefined') return false
  const nav = navigator as any
  if (nav.connection?.saveData) return true
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 3) return true
  if (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 3) return true
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true
  } catch { /* ignore */ }
  return false
}

type Tex = { day: any; night: any; bump: any; water: any }

/**
 * Returns a lit (Phong) material for the globe, switching between day and night looks with the
 * site theme. null until the colour textures have loaded; the globe shows a plain texture meanwhile.
 */
export function useThemeGlobeMaterial(isDayTheme: boolean, lite: boolean): any | null {
  const materialRef = useRef<any>(null)
  const texRef = useRef<Tex>({ day: null, night: null, bump: null, water: null })
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function init() {
      const THREE = await import('three')
      const loader = new THREE.TextureLoader()
      loader.setCrossOrigin('anonymous')
      const load = (url: string) =>
        new Promise<any>((resolve) => loader.load(url, (t) => resolve(t), undefined, () => resolve(null)))

      const [day, night] = await Promise.all([load(GLOBE_TEXTURES.day), load(GLOBE_TEXTURES.night)])
      if (cancelled) { day?.dispose(); night?.dispose(); return }
      if (!day || !night) return
      day.colorSpace = THREE.SRGBColorSpace
      night.colorSpace = THREE.SRGBColorSpace
      day.anisotropy = night.anisotropy = 4
      texRef.current.day = day
      texRef.current.night = night

      const material = new THREE.MeshPhongMaterial({ map: day })
      materialRef.current = material
      setReady(true)

      // Relief and ocean shine follow, so the globe shows up first and sharpens a moment later
      if (lite) return
      const [bump, water] = await Promise.all([load(GLOBE_TEXTURES.bump), load(GLOBE_TEXTURES.water)])
      if (cancelled) { bump?.dispose(); water?.dispose(); return }
      texRef.current.bump = bump
      texRef.current.water = water
      applyLook(material, texRef.current, isDayThemeRef.current, THREE)
    }

    init().catch(() => {})

    return () => {
      cancelled = true
      materialRef.current?.dispose()
      const t = texRef.current
      t.day?.dispose(); t.night?.dispose(); t.bump?.dispose(); t.water?.dispose()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lite])

  const isDayThemeRef = useRef(isDayTheme)
  isDayThemeRef.current = isDayTheme

  useEffect(() => {
    if (!ready || !materialRef.current) return
    import('three').then((THREE) => applyLook(materialRef.current, texRef.current, isDayTheme, THREE)).catch(() => {})
  }, [isDayTheme, ready])

  return ready ? materialRef.current : null
}

function applyLook(m: any, t: Tex, day: boolean, THREE: any) {
  if (!m || !t.day || !t.night) return
  m.map = day ? t.day : t.night
  // Relief: mountains catch the light
  m.bumpMap = t.bump || null
  m.bumpScale = day ? 6 : 3
  // Oceans: a soft sun glint on water only
  m.specularMap = t.water || null
  m.specular = new THREE.Color(day ? 0x3d5d80 : 0x1d2a40)
  m.shininess = day ? 18 : 10
  // Night: city lights glow by themselves
  m.emissiveMap = day ? null : t.night
  m.emissive = new THREE.Color(day ? 0x000000 : 0xffe2b0)
  m.emissiveIntensity = day ? 0 : 1.1
  m.needsUpdate = true
}
