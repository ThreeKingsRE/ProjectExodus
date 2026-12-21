'use client'

import { memo, useRef, useState, useEffect, useMemo, useCallback } from 'react'
import dynamic from 'next/dynamic'
import { Vector3 } from 'three'
import {
  getArcsForYear,
  getPointsForYear,
  getArcsForPeriod,
  getBuildingPointsForPeriod,
  getRegionBoundsForPeriod,
  REGION_CENTROIDS,
  ERA_TIERS,
  type BuildingPoint,
  type GlobeArc,
  type RegionBounds,
} from '@/data/architecture/globeConnections'
import type { PeriodDefinition } from '@/data/architecture/periods'
import { useThemeGlobeMaterial, preferLiteGlobe, GLOBE_TEXTURES } from './useThemeGlobeMaterial'
import { makeBeacon, placeBeacon, beaconHeight, beaconMaterials } from './beacons'

const GlobeGL = dynamic(() => import('react-globe.gl'), { ssr: false })

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface ArchitectureGlobeProps {
  currentYear: number
  isDayTheme: boolean
  onReady?: () => void
  selectedPeriod?: PeriodDefinition | null
  onPointClick?: (point: { region: string; name: string; lat: number; lng: number }) => void
  showArcs?: boolean
  /** Phones: sized for a narrow screen (the touch rule decides between spinning and scrolling) */
  sphereOnly?: boolean
  /** Pixels at the top of the canvas covered by the title (the globe is centred in the free space) */
  insetTop?: number
  /** Pixels at the bottom of the canvas covered by the timeline */
  insetBottom?: number
  /** True while the timeline slider is being dragged: arcs and dots switch instantly instead of animating */
  scrubbing?: boolean
}

interface GeoJSONFeature {
  type: string
  properties: Record<string, unknown>
  geometry: {
    type: string
    coordinates: unknown
  }
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

// Levant — first architectural influence (Natufian, ~12000 BCE)
const SEED_LAT = 31.8
const SEED_LNG = 35.2

// Camera altitude — standard viewing distance (the period zoom levels in the data are tuned to it)
const IDLE_ALTITUDE = 2.4
/** globe.gl's camera: 50 degree vertical field of view, so tan(25 degrees) */
const HALF_FOV_TAN = Math.tan((25 * Math.PI) / 180)

// Highest arc above the ground (in globe radii), plus a little for the line width
const ARC_SHELL = 1 + Math.max(...ERA_TIERS.map((t) => t.altitude)) + 0.04

/**
 * Camera distance that draws the sphere at a set size in the space left between the title and
 * the timeline. The canvas itself fills the whole screen, so connection arcs (which rise up to
 * 0.7 globe radii above the surface) are never cut off by the edge of a smaller box.
 */
function idleAltitudeFor(width: number, height: number, insetTop: number, insetBottom: number, phone: boolean): number {
  if (width <= 0 || height <= 0) return IDLE_ALTITUDE
  const free = Math.max(120, height - insetTop - insetBottom)
  // Sphere radius in pixels: as large as the free space allows, while leaving room for the arcs
  const radiusPx = phone ? Math.min(width * 0.31, free * 0.38) : Math.min(width * 0.3, free * 0.38)
  const focalPx = (height / 2) / HALF_FOV_TAN
  let distance = focalPx / radiusPx // in globe radii

  // The tallest arcs rise to ARC_SHELL radii from the centre of the earth. Step back far enough
  // that this whole shell fits in the free space, so no arc ever runs off the screen or under the
  // timeline, whichever way the globe is turned. (The shell's outline on screen is
  // A / sqrt(d^2 - A^2) of the focal length, which gives the distance below.)
  const half = Math.max(40, Math.min(width / 2 - 10, free / 2 + 4))
  const t = half / focalPx
  distance = Math.max(distance, ARC_SHELL * Math.sqrt(1 + 1 / (t * t)))

  return Math.min(9, Math.max(1.2, distance - 1))
}

// ---------------------------------------------------------------------------
// Layer accessors. Kept outside the component so they never change between renders: globe.gl
// rebuilds a whole layer (all 250 country outlines, every arc) whenever an accessor function is
// new, which is what made the timeline slider stutter.
// ---------------------------------------------------------------------------

const arcStartLat = (d: any) => d.fromLat
const arcStartLng = (d: any) => d.fromLng
const arcEndLat = (d: any) => d.toLat
const arcEndLng = (d: any) => d.toLng
const arcColor = (d: any) => d.eraColor
const arcAltitude = (d: any) => d.eraAltitude
const pointLat = (d: any) => d.lat
const pointLng = (d: any) => d.lng
const pointColor = (d: any) => (d.isBuilding ? '#FFFFFF' : '#D4A54A')
const pointAltitude = (d: any) => (d.isBuilding ? 0.015 : 0.01)
const pointLabel = (d: any) => d.name
const clearColor = () => 'rgba(0,0,0,0)'
// Golden polygon borders — subtle, cinematic
const polygonStrokeColor = () => 'rgba(212, 165, 74, 0.3)'

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

function ArchitectureGlobe({
  currentYear,
  isDayTheme,
  onReady,
  selectedPeriod,
  onPointClick,
  showArcs = true,
  sphereOnly = false,
  insetTop = 0,
  insetBottom = 0,
  scrubbing = false,
}: ArchitectureGlobeProps) {
  const globeRef = useRef<any>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
  const idleAltitude = idleAltitudeFor(dimensions.width, dimensions.height, insetTop, insetBottom, sphereOnly)
  const idleAltitudeRef = useRef(idleAltitude)
  idleAltitudeRef.current = idleAltitude
  /** Phones: region dots drawn a little larger so a fingertip can hit them */
  const dotScale = sphereOnly ? 1.5 : 1
  const [countries, setCountries] = useState<GeoJSONFeature[]>([])

  const globeInitializedRef = useRef(false)
  const onReadyRef = useRef(onReady)
  onReadyRef.current = onReady

  // Store the camera position before period selection to restore later
  const prePeriodPovRef = useRef<{ lat: number; lng: number; altitude: number } | null>(null)

  // -------------------------------------------------------------------------
  // Material — always use theme material (day/night texture)
  // -------------------------------------------------------------------------

  // Weak devices get a lighter globe (no relief, ocean shine or clouds)
  const [lite] = useState(() => preferLiteGlobe())
  const globeMaterial = useThemeGlobeMaterial(isDayTheme, lite)

  // -------------------------------------------------------------------------
  // Container resize
  // -------------------------------------------------------------------------

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect
        setDimensions({ width, height })
      }
    })

    observer.observe(container)

    const rect = container.getBoundingClientRect()
    setDimensions({ width: rect.width, height: rect.height })

    return () => observer.disconnect()
  }, [])

  // -------------------------------------------------------------------------
  // Load country borders GeoJSON
  // -------------------------------------------------------------------------

  useEffect(() => {
    let cancelled = false

    fetch('/globe/countries.geojson')
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled && data && data.features) {
          setCountries(data.features)
        }
      })
      .catch(() => {})

    return () => { cancelled = true }
  }, [])

  // -------------------------------------------------------------------------
  // Globe init — set camera + enable user rotation (no auto-spin)
  // -------------------------------------------------------------------------

  const [globeReady, setGlobeReady] = useState(false)
  const userMovedRef = useRef(false)

  useEffect(() => {
    let raf: number

    const tryInit = () => {
      const globe = globeRef.current
      if (!globe || globeInitializedRef.current) return

      // Phones have very dense screens; cap the resolution so the globe stays smooth
      try { globe.renderer?.()?.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)) } catch { /* keep default */ }
      globe.pointOfView({ lat: SEED_LAT, lng: SEED_LNG, altitude: idleAltitudeRef.current })

      const controls = globe.controls()
      if (controls) {
        controls.enableDamping = true
        controls.dampingFactor = 0.1
        controls.autoRotate = false
        controls.enableRotate = true

        // Touch gestures on phones and tablets (see the touch rule effect below):
        //   a touch that starts on the sphere -> spins the globe in any direction, page stays still
        //   a touch anywhere else             -> scrolls the page, globe stays still
        // Default OrbitControls TWO is DOLLY_PAN; DOLLY_ROTATE (3) keeps two-finger tilt on the sphere.
        if (controls.touches) {
          controls.touches.TWO = 3 // THREE.TOUCH.DOLLY_ROTATE
        }
        // Once someone drags or zooms, stop resizing the sphere for them
        controls.addEventListener?.('start', () => { userMovedRef.current = true })
      }

      globeInitializedRef.current = true
      setGlobeReady(true)
      onReadyRef.current?.()
    }

    const poll = () => {
      if (!globeInitializedRef.current) {
        tryInit()
        raf = requestAnimationFrame(poll)
      }
    }

    raf = requestAnimationFrame(poll)
    return () => cancelAnimationFrame(raf)
  }, [])

  // Settings that depend on phone vs. larger screen. Re-applied whenever that changes,
  // for example when a phone is turned sideways, so a rotated phone never keeps the wrong ones.
  const lastModeRef = useRef<boolean | null>(null)
  useEffect(() => {
    const globe = globeRef.current
    if (!globeReady || !globe) return
    const controls = globe.controls()
    if (controls) {
      // Zoom in with a pinch (on the globe) or the mouse wheel; zooming out stops at the starting view
      controls.enableZoom = true
      // OrbitControls sets the canvas to touch-action 'none', which traps page scrolling everywhere.
      // pan-y lets a swipe beside the sphere scroll the page; the touch rule effect holds the page
      // still when the finger starts on the sphere.
      if (controls.domElement) controls.domElement.style.touchAction = 'pan-y'
    }
    // Move the camera to the right distance when the mode changes after the first load
    if (lastModeRef.current !== null && lastModeRef.current !== sphereOnly && !selectedPeriod) {
      const pov = globe.pointOfView()
      globe.pointOfView({ lat: pov.lat, lng: pov.lng, altitude: idleAltitudeRef.current }, 600)
    }
    lastModeRef.current = sphereOnly
  }, [globeReady, sphereOnly]) // eslint-disable-line react-hooks/exhaustive-deps

  // Zoom limits: in to just above the ground, out no further than the starting view (where every
  // arc fits on screen). Follows the starting view when the screen size changes.
  useEffect(() => {
    const globe = globeRef.current
    if (!globeReady || !globe) return
    const controls = globe.controls?.()
    if (!controls) return
    const R = globe.getGlobeRadius?.() ?? 100
    controls.minDistance = R * 1.15
    controls.maxDistance = R * (1 + idleAltitude) + 0.5
  }, [globeReady, idleAltitude])

  // Touch rule: a finger that lands on the sphere itself locks the page and only turns the globe,
  // up, down and sideways. A finger that lands anywhere else (beside the sphere, on an arc out in
  // space, on empty stage) scrolls the page and leaves the globe alone. The hit test uses the
  // sphere's outline on screen, not the whole canvas. Mouse and pen keep the usual drag to spin.
  useEffect(() => {
    const globe = globeRef.current
    const host = containerRef.current
    if (!globeReady || !globe || !host) return
    const controls = globe.controls?.()
    const canvas: HTMLElement | undefined = controls?.domElement
    if (!controls || !canvas) return

    const centre = new Vector3()
    const onSphere = (clientX: number, clientY: number) => {
      const camera = globe.camera?.()
      if (!camera) return false
      const rect = canvas.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return false
      // Where the centre of the earth lands on screen (includes the view offset)
      centre.set(0, 0, 0).project(camera)
      const cx = rect.left + ((centre.x + 1) / 2) * rect.width
      const cy = rect.top + ((1 - centre.y) / 2) * rect.height
      // How big the sphere's outline is on screen
      const R = globe.getGlobeRadius?.() ?? 100
      const d = camera.position.length()
      if (d <= R) return true
      const halfFov = ((camera.fov ?? 50) * Math.PI) / 360
      const r = ((rect.height / 2) * Math.tan(Math.asin(R / d))) / Math.tan(halfFov)
      return Math.hypot(clientX - cx, clientY - cy) <= r + 4
    }

    const touches = new Set<number>()
    let locked = false // this gesture started on the sphere

    // Capture phase on the wrapper, so this runs before the controls see the finger
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') return
      if (touches.size === 0) {
        locked = onSphere(e.clientX, e.clientY)
        controls.enabled = locked
      }
      touches.add(e.pointerId)
    }
    const onEnd = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') return
      touches.delete(e.pointerId)
      if (touches.size === 0) {
        locked = false
        controls.enabled = true
      }
    }
    // Stops the page from scrolling while a finger that started on the sphere moves
    // Mouse wheel / trackpad: over the globe it zooms; beside the globe, or when already zoomed all
    // the way out and scrolling further down, it scrolls the page as usual.
    const onWheel = (e: WheelEvent) => {
      const camera = globe.camera?.()
      const atStart = camera && controls.maxDistance && camera.position.length() >= controls.maxDistance - 1
      if (!onSphere(e.clientX, e.clientY) || (atStart && e.deltaY > 0)) {
        controls.enableZoom = false
        requestAnimationFrame(() => { controls.enableZoom = true })
      }
    }

    const onTouchMove = (e: TouchEvent) => {
      if (locked && e.cancelable) e.preventDefault()
    }

    host.addEventListener('pointerdown', onDown, true)
    host.addEventListener('wheel', onWheel, { capture: true, passive: true })
    window.addEventListener('pointerup', onEnd, true)
    window.addEventListener('pointercancel', onEnd, true)
    canvas.addEventListener('touchmove', onTouchMove, { passive: false })
    return () => {
      host.removeEventListener('pointerdown', onDown, true)
      host.removeEventListener('wheel', onWheel, true)
      window.removeEventListener('pointerup', onEnd, true)
      window.removeEventListener('pointercancel', onEnd, true)
      canvas.removeEventListener('touchmove', onTouchMove)
      controls.enabled = true
    }
  }, [globeReady])

  // Scene for a realistic look: a sun that lights the globe from just above and left of the viewer
  // (so whatever you turn toward you is lit, with soft shade toward the edge), drifting clouds,
  // and a quiet field of stars behind. Clouds are left out on the lite globe and in Regions view,
  // where they would sit over the region outlines.
  const showArcsRef = useRef(showArcs)
  showArcsRef.current = showArcs
  const isDayRef = useRef(isDayTheme)
  isDayRef.current = isDayTheme
  const cloudsRef = useRef<any>(null)
  useEffect(() => {
    const globe = globeRef.current
    if (!globeReady || !globe) return
    let raf = 0
    let disposed = false
    const added: any[] = []

    import('three').then((THREE) => {
      if (disposed) return
      const scene = globe.scene?.()
      const camera = globe.camera?.()
      if (!scene || !camera) return
      const R = globe.getGlobeRadius?.() ?? 100
      const noHit = () => {}

      // Light
      const ambient = new THREE.AmbientLight(0xffffff, 0)
      const sun = new THREE.DirectionalLight(0xffffff, 0)
      // Swap globe.gl's default flat lighting for ours
      for (const o of [...scene.children]) if ((o as any).isLight) scene.remove(o)
      scene.add(ambient, sun); added.push(ambient, sun)

      // Stars: a few thousand points far behind the globe; no download needed
      const count = lite ? 900 : 2200
      const pos = new Float32Array(count * 3)
      const col = new Float32Array(count * 3)
      for (let i = 0; i < count; i++) {
        const u = Math.random() * 2 - 1
        const t = Math.random() * Math.PI * 2
        const k = Math.sqrt(1 - u * u)
        const dist = R * (28 + Math.random() * 10)
        pos[i * 3] = dist * k * Math.cos(t)
        pos[i * 3 + 1] = dist * u
        pos[i * 3 + 2] = dist * k * Math.sin(t)
        const b = 0.35 + Math.random() * 0.65
        col[i * 3] = b; col[i * 3 + 1] = b; col[i * 3 + 2] = Math.min(1, b * 1.08)
      }
      const starGeo = new THREE.BufferGeometry()
      starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
      starGeo.setAttribute('color', new THREE.BufferAttribute(col, 3))
      const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({
        size: 1.6, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false,
      }))
      stars.raycast = noHit
      scene.add(stars); added.push(stars)

      // Clouds: a thin see-through shell just above the ground, below the arcs and points
      if (!lite) {
        new THREE.TextureLoader().setCrossOrigin('anonymous').load(GLOBE_TEXTURES.clouds, (tex: any) => {
          if (disposed) { tex.dispose(); return }
          tex.colorSpace = THREE.SRGBColorSpace
          const clouds = new THREE.Mesh(
            new THREE.SphereGeometry(R * 1.004, 72, 72),
            new THREE.MeshPhongMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0.8 }),
          )
          clouds.raycast = noHit
          clouds.renderOrder = 1
          scene.add(clouds); added.push(clouds)
          cloudsRef.current = clouds
        }, undefined, () => { /* no clouds, no problem */ })
      }

      const lightDir = new THREE.Vector3()
      let last = performance.now()
      const tick = (now: number) => {
        const dt = Math.min(100, now - last)
        last = now
        // Sun sits up and to the left of the camera, so the lit side always faces the viewer
        lightDir.set(-0.55, 0.45, 1).applyQuaternion(camera.quaternion)
        sun.position.copy(lightDir).multiplyScalar(R * 10)
        const day = isDayRef.current
        ambient.intensity = day ? 0.55 * Math.PI : 0.28 * Math.PI
        sun.intensity = day ? 0.8 * Math.PI : 0.45 * Math.PI
        // Beacons breathe softly
        const bm = beaconMaterials()
        if (bm) {
          const k = 0.5 + 0.5 * Math.sin(now / 900)
          bm.glowMat.opacity = 0.5 + 0.3 * k
          bm.poolMat.opacity = 0.65 + 0.3 * k
        }
        const clouds = cloudsRef.current
        if (clouds) {
          clouds.visible = showArcsRef.current
          clouds.rotation.y += dt * 0.0000045 // one slow turn every few minutes
          clouds.material.opacity = day ? 0.8 : 0.32
        }
        raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }).catch(() => {})

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      const scene = globe.scene?.()
      for (const o of added) {
        scene?.remove(o)
        o.geometry?.dispose?.()
        o.material?.map?.dispose?.()
        o.material?.dispose?.()
      }
      cloudsRef.current = null
    }
  }, [globeReady, lite])

  // Keep the sphere the right size when the space changes (turning the phone, the timeline being
  // measured). Phones have no zoom so this always applies; on desktop only until the visitor zooms or drags.
  useEffect(() => {
    const globe = globeRef.current
    if (!globeReady || !globe || selectedPeriod || (!sphereOnly && userMovedRef.current)) return
    const pov = globe.pointOfView()
    if (Math.abs(pov.altitude - idleAltitude) > 0.05) {
      globe.pointOfView({ lat: pov.lat, lng: pov.lng, altitude: idleAltitude }, 300)
    }
  }, [globeReady, sphereOnly, idleAltitude]) // eslint-disable-line react-hooks/exhaustive-deps

  // Centre the sphere in the free space between the title and the timeline, while the canvas
  // itself still runs edge to edge (a camera view offset shifts the picture without a smaller box).
  useEffect(() => {
    const globe = globeRef.current
    const { width, height } = dimensions
    if (!globeReady || !globe || width <= 0 || height <= 0) return
    const camera = globe.camera?.()
    if (!camera) return
    const shift = Math.round((insetBottom - insetTop) / 2)
    if (shift === 0) camera.clearViewOffset?.()
    else camera.setViewOffset(width, height, 0, shift, width, height)
    camera.updateProjectionMatrix()
  }, [globeReady, dimensions, insetTop, insetBottom])

  // Phones: stop drawing the globe once page content covers it, so scrolling stays smooth
  useEffect(() => {
    if (!sphereOnly) return
    let paused = false
    const onScroll = () => {
      const globe = globeRef.current
      if (!globe) return
      const covered = window.scrollY > window.innerHeight * 0.85
      if (covered && !paused) { globe.pauseAnimation?.(); paused = true }
      else if (!covered && paused) { globe.resumeAnimation?.(); paused = false }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); globeRef.current?.resumeAnimation?.() }
  }, [sphereOnly])

  // -------------------------------------------------------------------------
  // Camera animation when selectedPeriod changes
  // -------------------------------------------------------------------------

  useEffect(() => {
    const globe = globeRef.current
    if (!globe || !globeInitializedRef.current) return

    if (selectedPeriod) {
      // Save current POV before zooming
      const currentPov = globe.pointOfView()
      if (!prePeriodPovRef.current) {
        prePeriodPovRef.current = {
          lat: currentPov.lat,
          lng: currentPov.lng,
          altitude: currentPov.altitude,
        }
      }

      const bounds = getRegionBoundsForPeriod(selectedPeriod.id)
      if (bounds) {
        globe.pointOfView(
          // Scaled so a period frames the same area whatever the screen shape
          { lat: bounds.center.lat, lng: bounds.center.lng, altitude: Math.min(idleAltitudeRef.current, bounds.altitude * (idleAltitudeRef.current / IDLE_ALTITUDE)) },
          1500
        )
      }
    } else if (prePeriodPovRef.current) {
      // Restore previous camera position
      globe.pointOfView(prePeriodPovRef.current, 1200)
      prePeriodPovRef.current = null
    }
  }, [selectedPeriod])

  // -------------------------------------------------------------------------
  // Derived data — arcs, points, and buildings
  // -------------------------------------------------------------------------

  const arcsData = useMemo(() => {
    if (!showArcs) return []
    if (selectedPeriod) return getArcsForPeriod(selectedPeriod.id)
    return getArcsForYear(currentYear)
  }, [currentYear, selectedPeriod, showArcs])

  const pointsData = useMemo(() => {
    // When arcs are hidden, show all regions that have any connection up to the current year
    if (!showArcs) {
      const allArcs = getArcsForYear(currentYear)
      const regionCounts = new Map<string, number>()
      for (const arc of allArcs) {
        regionCounts.set(arc.sourceRegion, (regionCounts.get(arc.sourceRegion) || 0) + 1)
        regionCounts.set(arc.targetRegion, (regionCounts.get(arc.targetRegion) || 0) + 1)
      }
      const points: any[] = []
      for (const [region, count] of regionCounts) {
        const centroid = REGION_CENTROIDS[region]
        if (centroid) {
          points.push({ lat: centroid.lat, lng: centroid.lng, region, name: centroid.name, connectionCount: count })
        }
      }
      return points
    }
    if (selectedPeriod) {
      // Build points from arcs for selected period
      const regionCounts = new Map<string, number>()
      for (const arc of arcsData) {
        regionCounts.set(arc.sourceRegion, (regionCounts.get(arc.sourceRegion) || 0) + 1)
        regionCounts.set(arc.targetRegion, (regionCounts.get(arc.targetRegion) || 0) + 1)
      }
      const points: any[] = []
      for (const [region, count] of regionCounts) {
        const centroid = REGION_CENTROIDS[region]
        if (centroid) {
          points.push({ lat: centroid.lat, lng: centroid.lng, region, name: centroid.name, connectionCount: count })
        }
      }
      return points
    }
    return getPointsForYear(currentYear)
  }, [currentYear, selectedPeriod, arcsData, showArcs])

  const buildingPointsData = useMemo(() => {
    if (!selectedPeriod) return []
    return getBuildingPointsForPeriod(selectedPeriod.id)
  }, [selectedPeriod])

  // Merge region points + building points into a single points array. The same dot keeps the same
  // object from one year to the next, so moving the slider updates dots in place instead of
  // deleting and redrawing every one of them.
  const pointCacheRef = useRef(new Map<string, any>())
  const allPoints = useMemo(() => {
    const merged: any[] = !selectedPeriod ? pointsData : [
      ...pointsData,
      // Region points (larger, gold) + building points (smaller, white)
      ...buildingPointsData.map(b => ({
        lat: b.lat,
        lng: b.lng,
        region: 'building',
        name: `${b.name}\n${b.location} · ${b.year}`,
        connectionCount: 0.3, // Small marker
        isBuilding: true,
      })),
    ]
    const cache = pointCacheRef.current
    return merged.map((p) => {
      const key = `${p.region}|${p.name}|${p.lat}|${p.lng}|${p.connectionCount}`
      const hit = cache.get(key)
      if (hit) return hit
      cache.set(key, p)
      return p
    })
  }, [pointsData, buildingPointsData, selectedPeriod])

  const pointRadius = useCallback((d: any) => dotScale * (d.isBuilding
    ? 0.25
    : !showArcs
      ? Math.max(0.5, Math.min(1.2, d.connectionCount * 0.1))
      : Math.max(0.3, Math.min(1.0, d.connectionCount * 0.08))), [dotScale, showArcs])

  // Regions view: a straight beam of light stands up from each region (taller where more knowledge
  // flowed through it). Tapping a beam opens that region, just like tapping its dot.
  const beaconData = useMemo(
    () => (!showArcs && !selectedPeriod ? allPoints.filter((p) => !p.isBuilding) : []),
    [allPoints, showArcs, selectedPeriod],
  )
  const beaconObject = useCallback(() => makeBeacon(globeRef.current?.getGlobeRadius?.() ?? 100), [])
  const beaconUpdate = useCallback((obj: any, d: any) => {
    const globe = globeRef.current
    const c = globe?.getCoords?.(d.lat, d.lng, 0.003)
    if (c) placeBeacon(obj, c, globe.getGlobeRadius?.() ?? 100, beaconHeight(d.connectionCount))
  }, [])

  const onPointClickRef = useRef(onPointClick)
  onPointClickRef.current = onPointClick
  const handlePointClick = useCallback((point: any) => {
    if (point && point.region && point.region !== 'building') {
      onPointClickRef.current?.({ region: point.region, name: point.name, lat: point.lat, lng: point.lng })
    }
  }, [])

  const materialProps = useMemo(() => (globeMaterial
    ? { globeMaterial, globeImageUrl: '' }
    : { globeImageUrl: isDayTheme ? GLOBE_TEXTURES.day : GLOBE_TEXTURES.night }), [globeMaterial, isDayTheme])

  // -------------------------------------------------------------------------
  // Render
  // -------------------------------------------------------------------------

  return (
    <div ref={containerRef} className="w-full h-full flex items-center justify-center" style={{ touchAction: 'pan-y' }}>
      {dimensions.width > 0 && dimensions.height > 0 && (
        <div
          // The canvas fills the whole stage on every screen, so nothing (no round frame, no box edge)
          // cuts off the connection arcs. Up/down swipes scroll the page; sideways drags spin the globe.
          style={{ width: '100%', height: '100%', touchAction: 'pan-y' }}
        >
        <GlobeGL
          ref={globeRef}
          width={dimensions.width}
          height={dimensions.height}
          {...materialProps}
          backgroundImageUrl={null as any}
          showAtmosphere={true}
          atmosphereColor={isDayTheme ? '#8cc4ff' : '#4d7ee6'}
          atmosphereAltitude={0.2}
          // Arcs
          arcsData={arcsData}
          arcStartLat={arcStartLat}
          arcStartLng={arcStartLng}
          arcEndLat={arcEndLat}
          arcEndLng={arcEndLng}
          arcColor={arcColor}
          arcAltitude={arcAltitude}
          arcStroke={0.4}
          arcDashLength={1}
          arcDashGap={0}
          arcDashAnimateTime={0}
          // While the slider moves, new arcs appear at once; when it settles they grow in gently
          arcsTransitionDuration={scrubbing ? 0 : 350}
          // Points (region centroids + building locations when period selected)
          pointsData={allPoints}
          pointLat={pointLat}
          pointLng={pointLng}
          pointColor={pointColor}
          pointAltitude={pointAltitude}
          pointRadius={pointRadius}
          pointsTransitionDuration={scrubbing ? 0 : 300}
          pointLabel={pointLabel}
          onPointClick={handlePointClick}
          // Country borders
          polygonsData={countries}
          polygonCapColor={clearColor}
          polygonSideColor={clearColor}
          polygonStrokeColor={polygonStrokeColor}
          polygonAltitude={0.001}
          // Region beacons (Regions view)
          customLayerData={beaconData}
          customThreeObject={beaconObject}
          customThreeObjectUpdate={beaconUpdate}
          customLayerLabel={pointLabel}
          onCustomLayerClick={handlePointClick}
        />
        </div>
      )}
    </div>
  )
}

// Memoised: the timeline re-renders the landing on every slider step, but the globe only
// needs to redraw when its own inputs change.
export default memo(ArchitectureGlobe)
