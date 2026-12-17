/**
 * Render the home-page skyline to static SVG files.
 *
 *   npm run skyline            # write public/decorative/skyline-{day,dusk,night}.svg
 *   npm run skyline -- --check # CI: fail if the files are stale
 *
 * The artwork has ~15,000 shapes. As a React component it was sent to every
 * visitor twice over (as HTML and as JavaScript, ~3 MB). As a static file it
 * is downloaded once, compressed, cached, and reused for both copies of the loop.
 */
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { readFileSync, writeFileSync, existsSync } from 'fs'
import { gzipSync } from 'zlib'
import { SkylineArt, SKYLINE_CSS } from '../../components/decorative/skyline/SkylineArt'

const VARIANTS = {
  day: { isNightTime: false, foreground: '#473d35' },
  dusk: { isNightTime: true, foreground: '#473d35' },
  night: { isNightTime: true, foreground: '#f0f0ff' },
} as const

// After dark, buildings fall into shadow while lit windows and lamps keep their glow.
const SHADE: Record<string, number> = { day: 0, dusk: 0.35, night: 0.62 }
const NIGHT_BLUE = [20, 28, 48]
const WARM_LAMP = [240, 190, 112]
function shade(svg: string, amount: number): string {
  if (!amount) return svg
  return svg.replace(/(fill|stroke|stop-color)(="|:)#([0-9a-fA-F]{6})/g, (_m, attr: string, sep: string, hex: string) => {
    const n = parseInt(hex, 16)
    const rgb = [(n >> 16) & 255, (n >> 8) & 255, n & 255]
    const isLight = rgb[0] > 200 && rgb[1] > 120 && rgb[2] < 120
    if (hex.toLowerCase() === 'ff3a2f') return `${attr}${sep}#${hex}` // aviation lights stay red
    if (hex.toLowerCase() === 'ffd701') return `${attr}${sep}#ffd700` // city windows keep their original bright glow
    if (isLight) {
      // soften saturated yellow windows into a warm lamp glow
      const lamp = rgb.map((c, i) => Math.round((c * 0.3 + WARM_LAMP[i] * 0.7) * (1 - 0.2 * amount)))
      return `${attr}${sep}#${lamp.map((c) => c.toString(16).padStart(2, '0')).join('')}`
    }
    const grey = (rgb[0] + rgb[1] + rgb[2]) / 3
    const out = rgb.map((c, i) => {
      const desat = c + (grey - c) * 0.25
      return Math.round(desat * (1 - amount) + NIGHT_BLUE[i] * amount)
    })
    return `${attr}${sep}#${out.map((c) => c.toString(16).padStart(2, '0')).join('')}`
  })
}

// The distant city towers (wrapped in <g data-depth="back">) are always shaded
// deeper than the street buildings, so the back row never blends into the front row.
const BACK_SHADE: Record<string, number> = { day: 0.24, dusk: 0.62, night: 0.8 }
function shadeLayers(svg: string, name: string): string {
  const open = '<g data-depth="back">'
  const start = svg.indexOf(open)
  if (start < 0) return shade(svg, SHADE[name])
  // find the matching </g>
  let depth = 0
  const tag = /<g[\s>]|<\/g>/g
  tag.lastIndex = start
  let m: RegExpExecArray | null
  let end = -1
  while ((m = tag.exec(svg))) {
    if (m[0].startsWith('</')) depth--
    else depth++
    if (depth === 0) { end = m.index + 4; break }
  }
  if (end < 0) throw new Error('unbalanced back layer')
  return shade(svg.slice(0, start), SHADE[name]) + shade(svg.slice(start, end), BACK_SHADE[name]) + shade(svg.slice(end), SHADE[name])
}

const css = SKYLINE_CSS.replace(/\s+/g, ' ').replace(/\s*([{}:;,])\s*/g, '$1').trim()
const stale: string[] = []
for (const [name, props] of Object.entries(VARIANTS)) {
  let svg = renderToStaticMarkup(<SkylineArt {...props} />)
  // compact numbers and inject the animation CSS (it runs inside the image too)
  svg = svg.replace(/(\d+\.\d{2})\d+/g, '$1').replace(/^<svg([^>]*)>/, `<svg$1><style>${css}</style>`)
  svg = shadeLayers(svg, name)
  const out = `public/decorative/skyline-${name}.svg`
  if (process.argv.includes('--check')) {
    if (!existsSync(out) || readFileSync(out, 'utf8') !== svg) stale.push(out)
  } else {
    writeFileSync(out, svg)
    console.log(`${out}: ${Math.round(svg.length / 1024)} KB raw, ${Math.round(gzipSync(svg).length / 1024)} KB gzipped`)
  }
}
if (stale.length) {
  console.error(`Skyline files are out of date (run npm run skyline):\n  ${stale.join('\n  ')}`)
  process.exit(1)
}
