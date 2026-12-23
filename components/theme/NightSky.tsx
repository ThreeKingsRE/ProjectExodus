'use client'

import { useEffect, useRef } from 'react'
import { useTimeTheme } from '@/components/providers/TimeThemeProvider'
import {
  ROCHESTER,
  type Vec3,
  type Camera,
  equatorialToLocal,
  equatorialVector,
  localToGalactic,
  makeCamera,
  makeFaintStars,
  milkyWay,
  milkyWayBase,
  mul,
  project,
  starColor,
  unproject,
} from '@/lib/sky/realSky'

/**
 * The real sky over the visitor (Rochester unless they've shared their
 * location), drawn from the Yale Bright Star Catalog with the Milky Way along
 * the galactic plane. A still layer is redrawn once a minute as the sky turns;
 * only the brighter stars twinkle, and nothing moves for reduced-motion users.
 */

interface CatalogStar {
  v: Vec3
  mag: number
  color: [number, number, number]
}

let catalogPromise: Promise<CatalogStar[]> | null = null
function loadCatalog(): Promise<CatalogStar[]> {
  if (!catalogPromise) {
    catalogPromise = fetch('/sky/stars.json')
      .then((r) => r.json())
      .then((data: { stars: number[] }) => {
        const s = data.stars
        const out: CatalogStar[] = []
        for (let i = 0; i < s.length; i += 4) {
          out.push({ v: equatorialVector(s[i], s[i + 1]), mag: s[i + 2], color: starColor(s[i + 3]) })
        }
        return out
      })
      .catch(() => {
        catalogPromise = null
        return []
      })
  }
  return catalogPromise
}

let faintCache: Float32Array | null = null
function faintStars(): Float32Array {
  if (!faintCache) faintCache = makeFaintStars(22000)
  return faintCache
}

interface TwinkleStar {
  x: number
  y: number
  r: number
  color: [number, number, number]
  strength: number
  f1: number
  f2: number
  p1: number
  p2: number
}

const nextFrame = () => new Promise<number>((res) => requestAnimationFrame(res))

function clamp01(x: number) {
  return x < 0 ? 0 : x > 1 ? 1 : x
}

function smoothstep(a: number, b: number, x: number) {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

/** Pick the direction where the most Milky Way is above the horizon, so the band is in view. */
function pickAzimuth(width: number, height: number, toGal: (local: Vec3) => Vec3): number {
  let best = 180
  let bestScore = -1
  const v: Vec3 = [0, 0, 0]
  for (let az = 0; az < 360; az += 10) {
    const cam = makeCamera(width, height, az)
    let score = 0
    for (let j = 0; j < 8; j++) {
      for (let i = 0; i < 10; i++) {
        unproject(cam, ((i + 0.5) / 10) * width, ((j + 0.5) / 8) * height * 0.9, v)
        if (v[2] < 0.05) continue
        // Favour the band crossing the middle of the view, not hugging an edge.
        score += milkyWayBase(toGal(v)) * (1.15 - Math.abs((i + 0.5) / 10 - 0.5) * 1.6)
      }
    }
    // Slight preference for facing south, the classic view.
    score *= 1 + 0.15 * Math.cos(((az - 180) * Math.PI) / 180)
    if (score > bestScore) {
      bestScore = score
      best = az
    }
  }
  return best
}

export function NightSky({ darkness: darknessOverride }: { darkness?: number } = {}) {
  const { mode, sunAltitude, coords } = useTimeTheme()
  const stillRef = useRef<HTMLCanvasElement>(null)
  const twinkleRef = useRef<HTMLCanvasElement>(null)

  // 0 = bright twilight, 1 = full dark. Forced dark mode always shows full night.
  const darkness =
    darknessOverride ?? (mode === 'dark' ? 1 : clamp01((-sunAltitude - 3) / 13))
  const darknessKey = Math.round(darkness * 20) / 20
  const lat = coords?.latitude ?? ROCHESTER.latitude
  const lon = coords?.longitude ?? ROCHESTER.longitude

  useEffect(() => {
    const still = stillRef.current
    const twinkle = twinkleRef.current
    if (!still || !twinkle) return
    const stillCtx = still.getContext('2d')
    const twCtx = twinkle.getContext('2d')
    if (!stillCtx || !twCtx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let disposed = false
    let width = 0
    let height = 0
    let dpr = 1
    let azimuth: number | null = null
    let twinkles: TwinkleStar[] = []
    let renderToken = 0
    let hasDrawn = false
    let rafId = 0
    let minuteTimer: ReturnType<typeof setInterval> | null = null
    let resizeTimer: ReturnType<typeof setTimeout> | null = null
    const sprites = new Map<string, HTMLCanvasElement>()

    const sprite = (color: [number, number, number]) => {
      const key = color.join(',')
      let c = sprites.get(key)
      if (!c) {
        c = document.createElement('canvas')
        c.width = c.height = 32
        const g = c.getContext('2d')!
        const grad = g.createRadialGradient(16, 16, 0, 16, 16, 16)
        grad.addColorStop(0, `rgba(${key},1)`)
        grad.addColorStop(0.18, `rgba(${key},0.85)`)
        grad.addColorStop(0.4, `rgba(${key},0.22)`)
        grad.addColorStop(1, `rgba(${key},0)`)
        g.fillStyle = grad
        g.fillRect(0, 0, 32, 32)
        sprites.set(key, c)
      }
      return c
    }

    const size = () => {
      const w = window.innerWidth
      const h = Math.max(window.innerHeight, document.documentElement.clientHeight)
      const changed = Math.abs(w - width) > 1 || Math.abs(h - height) > 120 || width === 0
      if (!changed) return false
      width = w
      height = h
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      for (const c of [still, twinkle]) {
        c.width = Math.round(width * dpr)
        c.height = Math.round(height * dpr)
      }
      azimuth = null
      hasDrawn = false
      return true
    }

    const render = async () => {
      const token = ++renderToken
      const catalog = await loadCatalog()
      if (disposed || token !== renderToken) return

      const now = new Date()
      const eqToLocal = equatorialToLocal(now, lat, lon)
      const localToGal = localToGalactic(eqToLocal)
      const toGal = (v: Vec3) => mul(localToGal, v)
      if (azimuth === null) azimuth = pickAzimuth(width, height, toGal)
      const cam: Camera = makeCamera(width, height, azimuth)

      const W = Math.round(width * dpr)
      const H = Math.round(height * dpr)
      const d = darknessKey
      const mwStrength = smoothstep(0.55, 1, d)
      const mix = (a: number[], b: number[], t: number) => a.map((x, i) => Math.round(x + (b[i] - x) * t))
      const pt = { x: 0, y: 0 }

      // Sky: deep navy overhead, a little lighter toward the horizon.
      const drawSky = (ctx: CanvasRenderingContext2D) => {
        const top = mix([22, 38, 70], [3, 6, 14], d)
        const mid = mix([48, 62, 98], [6, 12, 26], d)
        const low = mix([150, 110, 110], [14, 24, 44], d)
        const sky = ctx.createLinearGradient(0, 0, 0, H)
        sky.addColorStop(0, `rgb(${top})`)
        sky.addColorStop(0.55, `rgb(${mid})`)
        sky.addColorStop(1, `rgb(${low})`)
        ctx.fillStyle = sky
        ctx.fillRect(0, 0, W, H)
      }

      // Faint unresolved stars, crowded along the band.
      const drawFaint = (ctx: CanvasRenderingContext2D) => {
        const faint = faintStars()
        ctx.fillStyle = 'rgb(225,230,245)'
        const px = Math.max(1, Math.round(dpr * 0.9))
        const v: Vec3 = [0, 0, 0]
        for (let i = 0; i < faint.length; i += 4) {
          v[0] = faint[i]; v[1] = faint[i + 1]; v[2] = faint[i + 2]
          const local = mul(eqToLocal, v)
          if (local[2] < 0.02) continue
          if (!project(cam, local, pt)) continue
          if (pt.x < 0 || pt.y < 0 || pt.x > width || pt.y > height) continue
          ctx.globalAlpha = (0.08 + 0.42 * faint[i + 3]) * mwStrength * smoothstep(0.02, 0.3, local[2])
          ctx.fillRect(pt.x * dpr, pt.y * dpr, px, px)
        }
        ctx.globalAlpha = 1
      }

      // Catalogue stars. The limit runs from about magnitude 1.5 in bright
      // twilight to 6 under a dark sky.
      const limit = 1.5 + 4.5 * d
      const nextTwinkles: TwinkleStar[] = []
      const drawStars = (ctx: CanvasRenderingContext2D) => {
        nextTwinkles.length = 0
        ctx.globalCompositeOperation = 'lighter'
        for (const s of catalog) {
          if (s.mag > limit) break
          const local = mul(eqToLocal, s.v)
          const alt = local[2]
          if (alt < 0) continue
          if (!project(cam, local, pt)) continue
          if (pt.x < -20 || pt.y < -20 || pt.x > width + 20 || pt.y > height + 20) continue
          // Atmospheric dimming toward the horizon.
          const airmass = 1 / Math.max(0.06, alt + 0.025)
          const mag = s.mag + 0.28 * (airmass - 1) + (6 - limit) * 0.15
          const flux = Math.pow(10, -0.4 * (mag - 6))
          const brightness = clamp01(0.3 + 0.17 * Math.log2(flux + 1))
          const r = (0.45 + 0.32 * Math.pow(flux, 0.22)) * dpr
          const doesTwinkle = s.mag < 3.2 && !reduceMotion
          const base = doesTwinkle ? 0.78 : 1
          const x = pt.x * dpr
          const y = pt.y * dpr
          if (s.mag < 2.6) {
            // Soft glow around the brightest stars.
            const glow = r * 5
            ctx.globalAlpha = 0.5 * brightness * base
            ctx.drawImage(sprite(s.color), x - glow, y - glow, glow * 2, glow * 2)
          }
          ctx.globalAlpha = brightness * base
          ctx.fillStyle = `rgb(${s.color})`
          ctx.beginPath()
          ctx.arc(x, y, r, 0, Math.PI * 2)
          ctx.fill()
          if (doesTwinkle) {
            nextTwinkles.push({
              x,
              y,
              r,
              color: s.color,
              // Stars low in the sky scintillate more.
              strength: brightness * (0.3 + 0.45 * (1 - clamp01(alt / 0.7))),
              f1: 0.8 + Math.random() * 1.6,
              f2: 2.3 + Math.random() * 2.8,
              p1: Math.random() * 6.28,
              p2: Math.random() * 6.28,
            })
          }
        }
        ctx.globalCompositeOperation = 'source-over'
        ctx.globalAlpha = 1
      }

      // Haze and a faint warm town glow just above the horizon.
      const drawHaze = (ctx: CanvasRenderingContext2D) => {
        const haze = ctx.createLinearGradient(0, H * 0.6, 0, H)
        haze.addColorStop(0, 'rgba(20,32,56,0)')
        haze.addColorStop(0.75, `rgba(${mix([90, 70, 80], [24, 34, 58], d)},0.35)`)
        haze.addColorStop(1, `rgba(${mix([200, 140, 110], [66, 56, 62], d)},0.45)`)
        ctx.fillStyle = haze
        ctx.fillRect(0, H * 0.6, W, H * 0.4)
      }

      const present = (mw: HTMLCanvasElement | null) => {
        const off = document.createElement('canvas')
        off.width = W
        off.height = H
        const ctx = off.getContext('2d')!
        drawSky(ctx)
        if (mw) {
          ctx.save()
          ctx.globalCompositeOperation = 'lighter'
          ctx.imageSmoothingEnabled = true
          ctx.imageSmoothingQuality = 'high'
          ctx.drawImage(mw, 0, 0, W, H)
          ctx.restore()
          drawFaint(ctx)
        }
        drawStars(ctx)
        drawHaze(ctx)
        stillCtx.clearRect(0, 0, W, H)
        stillCtx.drawImage(off, 0, 0)
        twinkles = nextTwinkles.slice()
        if (reduceMotion) twCtx.clearRect(0, 0, W, H)
      }

      // Stars straight away the first time; the Milky Way fills in after.
      if (!hasDrawn || mwStrength <= 0.01) {
        present(null)
        hasDrawn = true
      }
      if (mwStrength <= 0.01) return

      // Milky Way, computed at low resolution in slices so scrolling never stutters.
      const step = width > 900 ? 3 : 2
      const lw = Math.ceil(width / step)
      const lh = Math.ceil(height / step)
      const img = new ImageData(lw, lh)
      const v: Vec3 = [0, 0, 0]
      const col: Vec3 = [0, 0, 0]
      let j = 0
      while (j < lh) {
        const start = performance.now()
        for (; j < lh && performance.now() - start < 7; j++) {
          for (let i = 0; i < lw; i++) {
            unproject(cam, (i + 0.5) * step, (j + 0.5) * step, v)
            const idx = (j * lw + i) * 4
            img.data[idx + 3] = 255
            if (v[2] < -0.02) continue
            const I = milkyWay(toGal(v), col)
            if (I <= 0) continue
            // Fades into the haze and town light near the horizon.
            const ext = smoothstep(-0.02, 0.4, v[2])
            const k = 180 * (1 - Math.exp(-0.9 * I)) * ext * mwStrength
            img.data[idx] = Math.min(255, k * col[0])
            img.data[idx + 1] = Math.min(255, k * col[1])
            img.data[idx + 2] = Math.min(255, k * col[2])
          }
        }
        if (j < lh) {
          await nextFrame()
          if (disposed || token !== renderToken) return
        }
      }
      const mwCanvas = document.createElement('canvas')
      mwCanvas.width = lw
      mwCanvas.height = lh
      mwCanvas.getContext('2d')!.putImageData(img, 0, 0)
      if (disposed || token !== renderToken) return
      present(mwCanvas)
    }

    // Twinkle and the occasional meteor, about 30 frames a second.
    let last = 0
    let meteor: { x: number; y: number; dx: number; dy: number; t: number; life: number } | null = null
    let nextMeteor = performance.now() + 25000 + Math.random() * 50000
    const loop = (t: number) => {
      rafId = requestAnimationFrame(loop)
      if (t - last < 33) return
      last = t
      const W = twinkle.width
      const H = twinkle.height
      twCtx.clearRect(0, 0, W, H)
      twCtx.globalCompositeOperation = 'lighter'
      const sec = t / 1000
      for (const s of twinkles) {
        const wobble = 0.5 + 0.32 * Math.sin(sec * s.f1 + s.p1) + 0.18 * Math.sin(sec * s.f2 + s.p2)
        const a = s.strength * wobble
        if (a < 0.02) continue
        const g = s.r * 3
        twCtx.globalAlpha = a
        twCtx.drawImage(sprite(s.color), s.x - g, s.y - g, g * 2, g * 2)
      }
      if (darknessKey > 0.7) {
        if (!meteor && t > nextMeteor) {
          const ang = (200 + Math.random() * 50) * (Math.PI / 180)
          const speed = (0.9 + Math.random() * 0.6) * Math.min(W, H)
          meteor = {
            x: W * (0.2 + Math.random() * 0.6),
            y: H * (0.05 + Math.random() * 0.3),
            dx: Math.cos(ang) * speed * (Math.random() < 0.5 ? -1 : 1),
            dy: -Math.sin(ang) * speed,
            t: 0,
            life: 0.5 + Math.random() * 0.4,
          }
        }
        if (meteor) {
          meteor.t += 0.033
          const p = meteor.t / meteor.life
          if (p >= 1) {
            meteor = null
            nextMeteor = t + 40000 + Math.random() * 60000
          } else {
            const hx = meteor.x + meteor.dx * meteor.t
            const hy = meteor.y + meteor.dy * meteor.t
            const tail = 0.12
            const tx = hx - meteor.dx * tail
            const ty = hy - meteor.dy * tail
            const grad = twCtx.createLinearGradient(hx, hy, tx, ty)
            const alpha = Math.sin(Math.PI * p) * 0.8
            grad.addColorStop(0, `rgba(255,255,255,${alpha})`)
            grad.addColorStop(1, 'rgba(255,255,255,0)')
            twCtx.globalAlpha = 1
            twCtx.strokeStyle = grad
            twCtx.lineWidth = 1.2 * dpr
            twCtx.beginPath()
            twCtx.moveTo(hx, hy)
            twCtx.lineTo(tx, ty)
            twCtx.stroke()
          }
        }
      }
      twCtx.globalCompositeOperation = 'source-over'
      twCtx.globalAlpha = 1
    }

    // a page that covers the whole sky (the careers pages) pauses it
    const covered = () => document.documentElement.dataset.cgApp === '1'
    const start = () => {
      if (!reduceMotion && !rafId && !covered()) rafId = requestAnimationFrame(loop)
    }
    const stop = () => {
      if (rafId) cancelAnimationFrame(rafId)
      rafId = 0
    }
    const onVisibility = () => {
      if (document.hidden) stop()
      else {
        render()
        start()
      }
    }
    const onResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        if (size()) render()
      }, 200)
    }

    size()
    render()
    start()
    minuteTimer = setInterval(() => {
      if (!document.hidden && !covered()) render()
    }, 60000)
    const onPause = () => stop()
    const onResume = () => { if (!document.hidden) { render(); start() } }
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('sky:pause', onPause)
    window.addEventListener('sky:resume', onResume)

    return () => {
      disposed = true
      stop()
      if (minuteTimer) clearInterval(minuteTimer)
      if (resizeTimer) clearTimeout(resizeTimer)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('sky:pause', onPause)
      window.removeEventListener('sky:resume', onResume)
    }
  }, [darknessKey, lat, lon])

  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true" style={{ background: '#03060e' }}>
      <canvas ref={stillRef} className="absolute inset-0 h-full w-full" />
      <canvas ref={twinkleRef} className="absolute inset-0 h-full w-full" />
    </div>
  )
}
