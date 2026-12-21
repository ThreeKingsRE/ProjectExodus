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
  const threeRef = useRef<any>(null)
  const loadRef = useRef<((url: string) => Promise<any>) | null>(null)
  const isDayThemeRef = useRef(isDayTheme)
  isDayThemeRef.current = isDayTheme
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function init() {
      const THREE = await import('three')
      threeRef.current = THREE
      const loader = new THREE.TextureLoader()
      loader.setCrossOrigin('anonymous')
      const load = (url: string) =>
        new Promise<any>((resolve) => loader.load(url, (t) => {
          if (cancelled) { t.dispose(); resolve(null); return }
          t.colorSpace = THREE.SRGBColorSpace
          t.anisotropy = 4
          resolve(t)
        }, undefined, () => resolve(null)))
      loadRef.current = load

      // Only the look that is showing is fetched up front; the other one loads if the theme changes
      const day = isDayThemeRef.current
      const first = await load(day ? GLOBE_TEXTURES.day : GLOBE_TEXTURES.night)
      if (cancelled || !first) return
      texRef.current[day ? 'day' : 'night'] = first

      const material = new THREE.MeshPhongMaterial({ map: first })
      materialRef.current = material
      applyLook(material, texRef.current, day, THREE)
      setReady(true)

      // Relief and ocean shine follow, so the globe shows up first and sharpens a moment later
      if (lite) return
      const [bump, water] = await Promise.all([load(GLOBE_TEXTURES.bump), load(GLOBE_TEXTURES.water)])
      if (cancelled) return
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
      texRef.current = { day: null, night: null, bump: null, water: null }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lite])

  // Theme change: fetch the other look the first time it is needed, then swap
  useEffect(() => {
    if (!ready || !materialRef.current) return
    let stale = false
    const key = isDayTheme ? 'day' : 'night'
    const apply = () => {
      if (!stale) applyLook(materialRef.current, texRef.current, isDayTheme, threeRef.current)
    }
    if (texRef.current[key]) { apply(); return }
    loadRef.current?.(isDayTheme ? GLOBE_TEXTURES.day : GLOBE_TEXTURES.night).then((t) => {
      if (!t) return
      if (stale) { t.dispose(); return }
      texRef.current[key] = t
      apply()
    })
    return () => { stale = true }
  }, [isDayTheme, ready])

  return ready ? materialRef.current : null
}

function applyLook(m: any, t: Tex, day: boolean, THREE: any) {
  const map = day ? t.day : t.night
  if (!m || !map || !THREE) return
  m.map = map
  // Relief: mountains catch the light
  m.bumpMap = t.bump || null
  m.bumpScale = day ? 6 : 3
  // Oceans: a soft sun glint on water only
  m.specularMap = t.water || null
  m.specular = new THREE.Color(day ? 0x3d5d80 : 0x1d2a40)
  m.shininess = day ? 18 : 10
  // Night: city lights glow by themselves
  m.emissiveMap = day ? null : map
  m.emissive = new THREE.Color(day ? 0x000000 : 0xffe2b0)
  m.emissiveIntensity = day ? 0 : 1.1
  m.needsUpdate = true
}
