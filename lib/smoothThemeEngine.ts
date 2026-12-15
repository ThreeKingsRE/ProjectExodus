/**
 * Smooth Theme Engine for Project Exodus
 *
 * Creates continuous, gradual color transitions throughout the day,
 * mimicking natural sun cycles for an immersive "outdoor" experience.
 *
 * Features:
 * - Continuous color interpolation (not discrete phase jumps)
 * - HSL color space blending for natural transitions
 * - Real sunrise/sunset data via suncalc
 * - Persistent storage of all preferences (indefinite)
 * - 24-keyframe color system for smooth gradients
 */

import * as SunCalc from 'suncalc'

// ============================================
// TYPE DEFINITIONS
// ============================================

export interface ThemeColors {
  background: string
  foreground: string
  primary: string
  primaryForeground: string
  secondary: string
  secondaryForeground: string
  accent: string
  accentForeground: string
  muted: string
  mutedForeground: string
  card: string
  cardForeground: string
  border: string
}

export interface TimeKeyframe {
  hour: number // 0-24 (can be decimal for precise timing)
  colors: ThemeColors
  label: string
}

export interface UserPreferences {
  mode: 'auto' | 'light' | 'dark'
  latitude: number | null
  longitude: number | null
  lastUpdated: number // timestamp
}

export interface SunTimes {
  sunrise: Date
  sunset: Date
  solarNoon: Date
  dawn: Date
  dusk: Date
  nauticalDawn: Date
  nauticalDusk: Date
}

// ============================================
// COLOR UTILITIES
// ============================================

/**
 * Convert hex color to HSL values
 */
function hexToHsl(hex: string): { h: number; s: number; l: number } {
  // Remove # if present
  hex = hex.replace(/^#/, '')

  // Parse hex to RGB
  const r = parseInt(hex.slice(0, 2), 16) / 255
  const g = parseInt(hex.slice(2, 4), 16) / 255
  const b = parseInt(hex.slice(4, 6), 16) / 255

  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  let h = 0
  let s = 0
  const l = (max + min) / 2

  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)

    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
      case g: h = ((b - r) / d + 2) / 6; break
      case b: h = ((r - g) / d + 4) / 6; break
    }
  }

  return { h: h * 360, s: s * 100, l: l * 100 }
}

/**
 * Convert HSL values to hex color
 */
function hslToHex(h: number, s: number, l: number): string {
  h = h / 360
  s = s / 100
  l = l / 100

  let r, g, b

  if (s === 0) {
    r = g = b = l
  } else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1
      if (t > 1) t -= 1
      if (t < 1/6) return p + (q - p) * 6 * t
      if (t < 1/2) return q
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6
      return p
    }

    const q = l < 0.5 ? l * (1 + s) : l + s - l * s
    const p = 2 * l - q
    r = hue2rgb(p, q, h + 1/3)
    g = hue2rgb(p, q, h)
    b = hue2rgb(p, q, h - 1/3)
  }

  const toHex = (x: number) => {
    const hex = Math.round(x * 255).toString(16)
    return hex.length === 1 ? '0' + hex : hex
  }

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

/**
 * Interpolate between two colors in HSL space
 * This produces more natural color transitions than RGB
 */
function interpolateColor(color1: string, color2: string, t: number): string {
  const hsl1 = hexToHsl(color1)
  const hsl2 = hexToHsl(color2)

  // Handle hue interpolation (wrap around 360)
  let h1 = hsl1.h
  let h2 = hsl2.h

  // Take the shorter path around the color wheel
  if (Math.abs(h2 - h1) > 180) {
    if (h1 < h2) {
      h1 += 360
    } else {
      h2 += 360
    }
  }

  const h = ((1 - t) * h1 + t * h2) % 360
  const s = (1 - t) * hsl1.s + t * hsl2.s
  const l = (1 - t) * hsl1.l + t * hsl2.l

  return hslToHex(h, s, l)
}

/** WCAG relative luminance of a #rrggbb color */
function luminance(hex: string): number {
  const n = parseInt(hex.replace('#', '').slice(0, 6), 16)
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2]
}
const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}

/**
 * Text that sits on a filled color (button labels). Blending dark text into white
 * passes through grey, which is unreadable on a mid-tone fill, so when the two
 * keyframes disagree, use whichever of them reads better on the current fill.
 */
function textOn(fill: string, fg1: string, fg2: string, t: number): string {
  const pick = fg1.toLowerCase() === fg2.toLowerCase()
    ? interpolateColor(fg1, fg2, t)
    : contrast(fg1, fill) >= contrast(fg2, fill) ? fg1 : fg2
  // Floor: never let a button label drop below 3:1 on its fill
  if (contrast(pick, fill) >= 3) return pick
  return contrast('#ffffff', fill) >= contrast('#1a1a1a', fill) ? '#ffffff' : '#1a1a1a'
}

/**
 * Body text on the page background. When the two keyframes put text on opposite
 * sides (dark text by day, light text at night), blending them passes through a
 * mid-tone that matches the mid-tone background, so the page goes unreadable for
 * a while each evening. Blend only when both sides agree; otherwise switch over
 * to whichever reads better, with a 4.5:1 floor.
 */
function readableOn(fill: string, fg1: string, fg2: string, t: number): string {
  const sameSide = (luminance(fg1) > 0.4) === (luminance(fg2) > 0.4)
  const pick = sameSide
    ? interpolateColor(fg1, fg2, t)
    : contrast(fg1, fill) >= contrast(fg2, fill) ? fg1 : fg2
  if (contrast(pick, fill) >= 4.5) return pick
  return contrast('#ffffff', fill) >= contrast('#1a1a1a', fill) ? '#ffffff' : '#1a1a1a'
}

/**
 * Interpolate between two ThemeColors objects
 */
function interpolateThemeColors(
  colors1: ThemeColors,
  colors2: ThemeColors,
  t: number
): ThemeColors {
  const primary = interpolateColor(colors1.primary, colors2.primary, t)
  const secondary = interpolateColor(colors1.secondary, colors2.secondary, t)
  const accent = interpolateColor(colors1.accent, colors2.accent, t)
  const background = interpolateColor(colors1.background, colors2.background, t)
  const card = interpolateColor(colors1.card, colors2.card, t)
  return {
    background,
    foreground: readableOn(background, colors1.foreground, colors2.foreground, t),
    primary,
    primaryForeground: textOn(primary, colors1.primaryForeground, colors2.primaryForeground, t),
    secondary,
    secondaryForeground: textOn(secondary, colors1.secondaryForeground, colors2.secondaryForeground, t),
    accent,
    accentForeground: textOn(accent, colors1.accentForeground, colors2.accentForeground, t),
    muted: interpolateColor(colors1.muted, colors2.muted, t),
    mutedForeground: textOn(background, colors1.mutedForeground, colors2.mutedForeground, t),
    card,
    cardForeground: readableOn(card, colors1.cardForeground, colors2.cardForeground, t),
    border: interpolateColor(colors1.border, colors2.border, t),
  }
}

// ============================================
// 24-HOUR COLOR KEYFRAMES
// ============================================

// Base color values (reused across keyframes)
const EARTH_600 = '#786856'
const EARTH_700 = '#625547'
const EARTH_800 = '#52473d'
const EARTH_900 = '#473d35'
const SAND_100 = '#f5f5f3'
const SAND_200 = '#e9e8e4'
const SAND_300 = '#dad8d1'
const SAND_400 = '#c5c2b8'
const SAND_50 = '#fafaf9'
const MOSS_400 = '#6baf72'
const MOSS_600 = '#36763d'
const TERRA_400 = '#df8567'
const TERRA_500 = '#d46643'
const TERRA_600 = '#c24f31'
const OCEAN_400 = '#5db0b0'
const OCEAN_500 = '#429393'

// Galaxy night colors
const GALAXY_BLACK = '#020208'
const GALAXY_DEEP = '#0a0a18'
const GALAXY_MUTED = '#1a1a2e'
const GALAXY_BORDER = '#2a2a4a'
const STAR_BLUE = '#6eb5ff'
const NEBULA_PURPLE = '#d4a0ff'
const AURORA_CYAN = '#7fdbca'
const STARLIGHT = '#f0f0ff'
const STARLIGHT_MUTED = '#8888aa'

// Foreground colors for buttons/badges
const WHITE = '#ffffff'
const DARK_FG = '#1a1a1a'

/**
 * 24 keyframes for smooth day-long color transitions
 * These represent key moments in the day cycle
 */
const TIME_KEYFRAMES: TimeKeyframe[] = [
  // DEEP NIGHT (12am - 3am)
  {
    hour: 0,
    label: 'Midnight',
    colors: {
      background: GALAXY_BLACK,
      foreground: STARLIGHT,
      primary: STAR_BLUE,
      primaryForeground: DARK_FG,
      secondary: NEBULA_PURPLE,
      secondaryForeground: DARK_FG,
      accent: AURORA_CYAN,
      accentForeground: DARK_FG,
      muted: GALAXY_MUTED,
      mutedForeground: STARLIGHT_MUTED,
      card: GALAXY_DEEP,
      cardForeground: STARLIGHT,
      border: GALAXY_BORDER,
    }
  },
  {
    hour: 2,
    label: 'Deep Night',
    colors: {
      background: GALAXY_BLACK,
      foreground: STARLIGHT,
      primary: STAR_BLUE,
      primaryForeground: DARK_FG,
      secondary: NEBULA_PURPLE,
      secondaryForeground: DARK_FG,
      accent: AURORA_CYAN,
      accentForeground: DARK_FG,
      muted: GALAXY_MUTED,
      mutedForeground: STARLIGHT_MUTED,
      card: GALAXY_DEEP,
      cardForeground: STARLIGHT,
      border: GALAXY_BORDER,
    }
  },
  // PRE-DAWN (3am - 5am)
  {
    hour: 3.5,
    label: 'Pre-Dawn',
    colors: {
      background: '#2a2520',
      foreground: '#d4cfc9',
      primary: '#6a7a70',
      primaryForeground: WHITE,
      secondary: '#9b6a5a',
      secondaryForeground: WHITE,
      accent: '#6a8a8a',
      accentForeground: WHITE,
      muted: '#3a3530',
      mutedForeground: '#a5a095',
      card: '#322d28',
      cardForeground: '#d4cfc9',
      border: '#4a4540',
    }
  },
  // DAWN (5am - 6am)
  {
    hour: 5,
    label: 'Early Dawn',
    colors: {
      background: '#4a3a3a',
      foreground: '#e5d5d0',
      primary: '#c47080',
      primaryForeground: WHITE,
      secondary: '#d08070',
      secondaryForeground: WHITE,
      accent: '#7090a0',
      accentForeground: WHITE,
      muted: '#5a4a4a',
      mutedForeground: '#b0a5a0',
      card: '#524545',
      cardForeground: '#e5d5d0',
      border: '#6a5a5a',
    }
  },
  {
    hour: 5.5,
    label: 'Dawn Breaking',
    colors: {
      background: '#f5e0e0',
      foreground: EARTH_800,
      primary: '#e07090',
      primaryForeground: WHITE,
      secondary: '#e09080',
      secondaryForeground: WHITE,
      accent: '#80a0b0',
      accentForeground: WHITE,
      muted: '#ead0d0',
      mutedForeground: EARTH_600,
      card: '#fff0f0',
      cardForeground: EARTH_800,
      border: '#e0c0c0',
    }
  },
  // SUNRISE (6am - 7am)
  {
    hour: 6,
    label: 'Sunrise',
    colors: {
      background: '#fff5f0',
      foreground: EARTH_800,
      primary: '#ff8ba7',
      primaryForeground: WHITE,
      secondary: '#ffb4a2',
      secondaryForeground: WHITE,
      accent: '#87b8c7',
      accentForeground: WHITE,
      muted: '#ffe8dd',
      mutedForeground: EARTH_600,
      card: '#fffaf7',
      cardForeground: EARTH_800,
      border: '#ffd4c4',
    }
  },
  {
    hour: 7,
    label: 'Golden Hour Morning',
    colors: {
      background: '#fff8f0',
      foreground: EARTH_800,
      primary: '#e8a05d',
      primaryForeground: WHITE,
      secondary: '#e89b8f',
      secondaryForeground: WHITE,
      accent: '#7eb8b8',
      accentForeground: WHITE,
      muted: '#f9e8d9',
      mutedForeground: EARTH_600,
      card: '#fffbf5',
      cardForeground: EARTH_800,
      border: '#f4d9c4',
    }
  },
  // MORNING (8am - 10am)
  {
    hour: 8,
    label: 'Early Morning',
    colors: {
      background: '#faf9f5',
      foreground: EARTH_800,
      primary: '#d09050',
      primaryForeground: WHITE,
      secondary: '#d08878',
      secondaryForeground: WHITE,
      accent: '#70a8a8',
      accentForeground: WHITE,
      muted: '#f0e8d8',
      mutedForeground: EARTH_600,
      card: '#fefcf8',
      cardForeground: EARTH_800,
      border: '#e8d8c0',
    }
  },
  {
    hour: 9,
    label: 'Mid Morning',
    colors: {
      background: '#f8f8f4',
      foreground: EARTH_900,
      primary: '#608858',
      primaryForeground: WHITE,
      secondary: TERRA_500,
      secondaryForeground: WHITE,
      accent: OCEAN_500,
      accentForeground: WHITE,
      muted: '#ece8e0',
      mutedForeground: EARTH_600,
      card: '#fcfcfa',
      cardForeground: EARTH_900,
      border: '#dcd8d0',
    }
  },
  // DAY (10am - 3pm)
  {
    hour: 10,
    label: 'Late Morning',
    colors: {
      background: SAND_50,
      foreground: EARTH_900,
      primary: MOSS_600,
      primaryForeground: WHITE,
      secondary: TERRA_500,
      secondaryForeground: WHITE,
      accent: OCEAN_500,
      accentForeground: WHITE,
      muted: SAND_200,
      mutedForeground: EARTH_600,
      card: '#ffffff',
      cardForeground: EARTH_900,
      border: SAND_300,
    }
  },
  {
    hour: 12,
    label: 'Midday',
    colors: {
      background: SAND_50,
      foreground: EARTH_900,
      primary: MOSS_600,
      primaryForeground: WHITE,
      secondary: TERRA_500,
      secondaryForeground: WHITE,
      accent: OCEAN_500,
      accentForeground: WHITE,
      muted: SAND_200,
      mutedForeground: EARTH_600,
      card: '#ffffff',
      cardForeground: EARTH_900,
      border: SAND_300,
    }
  },
  {
    hour: 14,
    label: 'Early Afternoon',
    colors: {
      background: SAND_50,
      foreground: EARTH_900,
      primary: MOSS_600,
      primaryForeground: WHITE,
      secondary: TERRA_500,
      secondaryForeground: WHITE,
      accent: OCEAN_500,
      accentForeground: WHITE,
      muted: SAND_200,
      mutedForeground: EARTH_600,
      card: '#ffffff',
      cardForeground: EARTH_900,
      border: SAND_300,
    }
  },
  // AFTERNOON (3pm - 5pm)
  {
    hour: 15,
    label: 'Afternoon',
    colors: {
      background: '#fff9e6',
      foreground: EARTH_900,
      primary: '#e89550',
      primaryForeground: WHITE,
      secondary: '#d88855',
      secondaryForeground: WHITE,
      accent: '#8fa89f',
      accentForeground: WHITE,
      muted: '#f4ebcd',
      mutedForeground: EARTH_700,
      card: '#fffcf0',
      cardForeground: EARTH_900,
      border: '#ead4b0',
    }
  },
  {
    hour: 16.5,
    label: 'Late Afternoon',
    colors: {
      background: '#fff5dc',
      foreground: EARTH_900,
      primary: '#e08040',
      primaryForeground: WHITE,
      secondary: '#d07545',
      secondaryForeground: WHITE,
      accent: '#9a9a8a',
      accentForeground: WHITE,
      muted: '#f0e0b8',
      mutedForeground: EARTH_700,
      card: '#fff8e8',
      cardForeground: EARTH_900,
      border: '#e0c898',
    }
  },
  // PRE-DUSK (5pm - 6pm) - Warm golden afternoon fading
  {
    hour: 17.5,
    label: 'Pre-Dusk',
    colors: {
      background: '#fff8ed',
      foreground: EARTH_900,
      primary: '#e07840',
      primaryForeground: WHITE,
      secondary: '#d06840',
      secondaryForeground: WHITE,
      accent: '#4a9090',
      accentForeground: WHITE,
      muted: '#f0e4d0',
      mutedForeground: EARTH_700,
      card: '#fffbf5',
      cardForeground: EARTH_900,
      border: '#e8d4b8',
    }
  },
  // DUSK (6pm - 7pm) - Warm peach/coral sunset beginning
  {
    hour: 18,
    label: 'Early Dusk',
    colors: {
      background: '#fff5e8',
      foreground: EARTH_900,
      primary: '#e06848',
      primaryForeground: WHITE,
      secondary: '#d85840',
      secondaryForeground: WHITE,
      accent: '#4a8888',
      accentForeground: WHITE,
      muted: '#f5e0c8',
      mutedForeground: EARTH_700,
      card: '#fff8f0',
      cardForeground: EARTH_900,
      border: '#e8c8a8',
    }
  },
  // GOLDEN HOUR (6:30pm) - Rich warm coral
  {
    hour: 18.5,
    label: 'Golden Hour',
    colors: {
      background: '#fff0e0',
      foreground: EARTH_900,
      primary: '#d85845',
      primaryForeground: WHITE,
      secondary: '#c85040',
      secondaryForeground: WHITE,
      accent: '#508080',
      accentForeground: WHITE,
      muted: '#f0d8c0',
      mutedForeground: EARTH_700,
      card: '#fff5ea',
      cardForeground: EARTH_900,
      border: '#e0c0a0',
    }
  },
  // SUNSET (7pm) - Deep coral/rose
  {
    hour: 19,
    label: 'Sunset Beginning',
    colors: {
      background: '#ffe8d8',
      foreground: EARTH_900,
      primary: '#d04840',
      primaryForeground: WHITE,
      secondary: '#b84840',
      secondaryForeground: WHITE,
      accent: '#587878',
      accentForeground: WHITE,
      muted: '#e8d0c0',
      mutedForeground: EARTH_700,
      card: '#fff0e4',
      cardForeground: EARTH_900,
      border: '#d8b8a0',
    }
  },
  // SUNSET PEAK (7:30pm) - Rich rose/magenta hints
  {
    hour: 19.5,
    label: 'Sunset Peak',
    colors: {
      background: '#f8e0d8',
      foreground: EARTH_900,
      primary: '#c84048',
      primaryForeground: WHITE,
      secondary: '#a84850',
      secondaryForeground: WHITE,
      accent: '#607070',
      accentForeground: WHITE,
      muted: '#e0c8c0',
      mutedForeground: EARTH_700,
      card: '#fce8e0',
      cardForeground: EARTH_900,
      border: '#d0b0a0',
    }
  },
  // LATE SUNSET (8pm) - Transitional dusky rose - CRITICAL BRIDGE
  {
    hour: 20,
    label: 'Late Sunset',
    colors: {
      background: '#d8c8c0',
      foreground: EARTH_900,
      primary: '#b84048',
      primaryForeground: WHITE,
      secondary: '#984858',
      secondaryForeground: WHITE,
      accent: '#606868',
      accentForeground: WHITE,
      muted: '#c8b8b0',
      mutedForeground: EARTH_800,
      card: '#e0d0c8',
      cardForeground: EARTH_900,
      border: '#b8a090',
    }
  },
  // TWILIGHT (8:20pm) - Darker bridge - smooth transition to dark
  {
    hour: 20.3,
    label: 'Twilight',
    colors: {
      background: '#7a6860',
      foreground: '#f0e8e0',
      primary: '#c06050',
      primaryForeground: WHITE,
      secondary: '#906068',
      secondaryForeground: WHITE,
      accent: '#608080',
      accentForeground: WHITE,
      muted: '#685850',
      mutedForeground: '#c8c0b8',
      card: '#6a5850',
      cardForeground: '#f0e8e0',
      border: '#585048',
    }
  },
  // EARLY EVENING (8:40pm) - Dark warm brown established
  {
    hour: 20.7,
    label: 'Early Evening',
    colors: {
      background: '#3a3028',
      foreground: '#f0e8e0',
      primary: '#c87058',
      primaryForeground: WHITE,
      secondary: '#a06070',
      secondaryForeground: WHITE,
      accent: '#6a9898',
      accentForeground: WHITE,
      muted: '#2a2520',
      mutedForeground: '#b8b0a8',
      card: '#322820',
      cardForeground: '#f0e8e0',
      border: '#4a4038',
    }
  },
  // EVENING (9pm) - Full dark warm theme
  {
    hour: 21,
    label: 'Evening',
    colors: {
      background: '#1a1815',
      foreground: '#f0e8e0',
      primary: '#7aa070',
      primaryForeground: WHITE,
      secondary: '#a07068',
      secondaryForeground: WHITE,
      accent: '#70a0a0',
      accentForeground: WHITE,
      muted: '#282420',
      mutedForeground: '#a8a098',
      card: '#222018',
      cardForeground: '#f0e8e0',
      border: '#383430',
    }
  },
  // NIGHT (9pm - 12am)
  {
    hour: 22,
    label: 'Night',
    colors: {
      background: GALAXY_BLACK,
      foreground: STARLIGHT,
      primary: STAR_BLUE,
      primaryForeground: DARK_FG,
      secondary: NEBULA_PURPLE,
      secondaryForeground: DARK_FG,
      accent: AURORA_CYAN,
      accentForeground: DARK_FG,
      muted: GALAXY_MUTED,
      mutedForeground: STARLIGHT_MUTED,
      card: GALAXY_DEEP,
      cardForeground: STARLIGHT,
      border: GALAXY_BORDER,
    }
  },
  {
    hour: 23,
    label: 'Late Night',
    colors: {
      background: GALAXY_BLACK,
      foreground: STARLIGHT,
      primary: STAR_BLUE,
      primaryForeground: DARK_FG,
      secondary: NEBULA_PURPLE,
      secondaryForeground: DARK_FG,
      accent: AURORA_CYAN,
      accentForeground: DARK_FG,
      muted: GALAXY_MUTED,
      mutedForeground: STARLIGHT_MUTED,
      card: GALAXY_DEEP,
      cardForeground: STARLIGHT,
      border: GALAXY_BORDER,
    }
  },
]

// ============================================
// SUN CALCULATIONS
// ============================================

/**
 * Get sun times for a given location and date.
 * Results are cached per day since sun times only change once daily.
 */
let _sunTimesCache: { key: string; value: SunTimes } | null = null

function getSunTimes(lat: number, lon: number, date: Date = new Date()): SunTimes {
  const cacheKey = `${lat.toFixed(2)}_${lon.toFixed(2)}_${date.getFullYear()}_${date.getMonth()}_${date.getDate()}`
  if (_sunTimesCache && _sunTimesCache.key === cacheKey) {
    return _sunTimesCache.value
  }

  const times = SunCalc.getTimes(date, lat, lon)
  const result: SunTimes = {
    sunrise: times.sunrise,
    sunset: times.sunset,
    solarNoon: times.solarNoon,
    dawn: times.dawn,
    dusk: times.dusk,
    nauticalDawn: times.nauticalDawn,
    nauticalDusk: times.nauticalDusk,
  }
  _sunTimesCache = { key: cacheKey, value: result }
  return result
}

/**
 * Adjust keyframe hours based on actual sunrise/sunset
 * This shifts the morning/evening colors to match real sun position
 */
function adjustKeyframesForLocation(
  keyframes: TimeKeyframe[],
  sunTimes: SunTimes
): TimeKeyframe[] {
  const sunriseHour = sunTimes.sunrise.getHours() + sunTimes.sunrise.getMinutes() / 60
  const sunsetHour = sunTimes.sunset.getHours() + sunTimes.sunset.getMinutes() / 60

  // Default sunrise/sunset assumptions (for the base keyframes)
  const defaultSunrise = 6.5
  const defaultSunset = 19.5

  // Calculate offsets
  const morningOffset = sunriseHour - defaultSunrise
  const eveningOffset = sunsetHour - defaultSunset

  return keyframes.map(kf => {
    let adjustedHour = kf.hour

    // Adjust morning keyframes (before noon)
    if (kf.hour >= 4 && kf.hour < 12) {
      // Gradually apply the offset
      const t = (kf.hour - 4) / 8 // 0 at 4am, 1 at noon
      adjustedHour = kf.hour + morningOffset * (1 - t)
    }
    // Adjust evening keyframes (after noon)
    else if (kf.hour >= 16 && kf.hour < 24) {
      // Gradually apply the offset
      const t = (kf.hour - 16) / 8 // 0 at 4pm, 1 at midnight
      adjustedHour = kf.hour + eveningOffset * (1 - t)
    }

    return { ...kf, hour: Math.max(0, Math.min(24, adjustedHour)) }
  })
}

// ============================================
// INTERPOLATION ENGINE
// ============================================

/**
 * Get the current interpolated theme colors
 */
export function getCurrentThemeColors(
  date: Date = new Date(),
  coords: { latitude: number; longitude: number } | null = null
): { colors: ThemeColors; phase: string; progress: number } {
  // Get current hour as decimal (e.g., 14.5 = 2:30pm)
  const currentHour = date.getHours() + date.getMinutes() / 60 + date.getSeconds() / 3600

  // Adjust keyframes if we have location data
  let keyframes = TIME_KEYFRAMES
  if (coords) {
    const sunTimes = getSunTimes(coords.latitude, coords.longitude, date)
    keyframes = adjustKeyframesForLocation(TIME_KEYFRAMES, sunTimes)
  }

  // Find the two keyframes we're between
  let prevKeyframe = keyframes[keyframes.length - 1]
  let nextKeyframe = keyframes[0]

  for (let i = 0; i < keyframes.length; i++) {
    if (keyframes[i].hour <= currentHour) {
      prevKeyframe = keyframes[i]
      nextKeyframe = keyframes[(i + 1) % keyframes.length]
    }
  }

  // Handle wrap-around at midnight
  let prevHour = prevKeyframe.hour
  let nextHour = nextKeyframe.hour

  if (nextHour < prevHour) {
    // Crossing midnight
    if (currentHour >= prevHour) {
      nextHour += 24
    } else {
      prevHour -= 24
    }
  }

  // Calculate interpolation factor (0 to 1)
  const hourRange = nextHour - prevHour
  const hourProgress = currentHour - prevHour
  const t = hourRange > 0 ? Math.max(0, Math.min(1, hourProgress / hourRange)) : 0

  // Smooth easing for more natural transitions
  const easedT = t * t * (3 - 2 * t) // Smoothstep easing

  // Interpolate colors
  const colors = interpolateThemeColors(prevKeyframe.colors, nextKeyframe.colors, easedT)

  return {
    colors,
    phase: prevKeyframe.label,
    progress: t,
  }
}

/**
 * True when the auto theme shows light text on a dark page at this moment, so
 * the sky behind the page should be the night sky. Keeps the sky and the text
 * colours in step (the night sky never sits behind dark text).
 */
export function isDarkPageAt(
  date: Date = new Date(),
  coords: { latitude: number; longitude: number } | null = null
): boolean {
  return luminance(getCurrentThemeColors(date, coords).colors.foreground) > 0.4
}

/**
 * Apply theme colors to CSS variables on the document
 */
export function applyThemeColors(colors: ThemeColors): void {
  const root = document.documentElement

  root.style.setProperty('--background', colors.background)
  root.style.setProperty('--foreground', colors.foreground)
  root.style.setProperty('--primary', colors.primary)
  root.style.setProperty('--primary-foreground', colors.primaryForeground)
  root.style.setProperty('--secondary', colors.secondary)
  root.style.setProperty('--secondary-foreground', colors.secondaryForeground)
  root.style.setProperty('--accent', colors.accent)
  root.style.setProperty('--accent-foreground', colors.accentForeground)
  root.style.setProperty('--muted', colors.muted)
  root.style.setProperty('--muted-foreground', colors.mutedForeground)
  root.style.setProperty('--card', colors.card)
  root.style.setProperty('--card-foreground', colors.cardForeground)
  root.style.setProperty('--border', colors.border)
}

/**
 * Clear applied theme colors (return to CSS class-based themes)
 */
export function clearThemeColors(): void {
  const root = document.documentElement

  root.style.removeProperty('--background')
  root.style.removeProperty('--foreground')
  root.style.removeProperty('--primary')
  root.style.removeProperty('--primary-foreground')
  root.style.removeProperty('--secondary')
  root.style.removeProperty('--secondary-foreground')
  root.style.removeProperty('--accent')
  root.style.removeProperty('--accent-foreground')
  root.style.removeProperty('--muted')
  root.style.removeProperty('--muted-foreground')
  root.style.removeProperty('--card')
  root.style.removeProperty('--card-foreground')
  root.style.removeProperty('--border')
}

// ============================================
// PERSISTENT STORAGE
// ============================================

const STORAGE_KEY = 'project_exodus_theme_prefs'

/**
 * Save user preferences to localStorage (persists indefinitely)
 */
export function savePreferences(prefs: Partial<UserPreferences>): void {
  const existing = loadPreferences()
  const updated: UserPreferences = {
    ...existing,
    ...prefs,
    lastUpdated: Date.now(),
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  } catch (e) {
    console.error('Failed to save theme preferences:', e)
  }
}

/**
 * Load user preferences from localStorage
 */
export function loadPreferences(): UserPreferences {
  const defaults: UserPreferences = {
    mode: 'auto',
    latitude: null,
    longitude: null,
    lastUpdated: 0,
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      // Migrate old modes to simplified set
      if (parsed.mode === 'morning') parsed.mode = 'light'
      if (parsed.mode === 'night') parsed.mode = 'dark'
      if (parsed.mode === 'sunrise' || parsed.mode === 'sunset' || parsed.mode === 'dusk') parsed.mode = 'auto'
      return { ...defaults, ...parsed }
    }
  } catch (e) {
    console.error('Failed to load theme preferences:', e)
  }

  return defaults
}

/**
 * Get current sun position (0 = midnight, 0.5 = noon, 1 = midnight)
 * Useful for animating sun/moon position in hero sections
 */
export function getSunPosition(
  date: Date = new Date(),
  coords: { latitude: number; longitude: number } | null = null
): { dayProgress: number; isDay: boolean; sunAltitude: number } {
  const hour = date.getHours() + date.getMinutes() / 60
  const dayProgress = hour / 24

  let sunAltitude = 0
  let isDay = hour >= 6 && hour < 20

  if (coords) {
    const sunPosition = SunCalc.getPosition(date, coords.latitude, coords.longitude)
    sunAltitude = sunPosition.altitude * (180 / Math.PI) // Convert to degrees
    isDay = sunAltitude > 0
  } else {
    // Simple approximation without location
    // Sun is highest at noon, lowest at midnight
    sunAltitude = Math.sin((hour - 6) * Math.PI / 12) * 90
  }

  return { dayProgress, isDay, sunAltitude }
}

/**
 * Get twilight progress (0 = full day, 1 = full night)
 * Useful for fading stars and other night elements
 */
export function getTwilightProgress(
  date: Date = new Date(),
  coords: { latitude: number; longitude: number } | null = null
): number {
  const { sunAltitude } = getSunPosition(date, coords)

  // Civil twilight: sun is 0° to -6° below horizon
  // Nautical twilight: -6° to -12°
  // Astronomical twilight: -12° to -18°

  if (sunAltitude > 6) return 0 // Full day
  if (sunAltitude < -12) return 1 // Full night

  // Interpolate through twilight
  return (6 - sunAltitude) / 18
}

/**
 * Get theme colors for a specific fixed mode
 */
export function getFixedModeColors(mode: 'light' | 'dark'): {
  colors: ThemeColors
  phase: string
  className: string
} {
  const modeMapping = {
    light: TIME_KEYFRAMES.find(kf => kf.hour === 12), // Midday
    dark: TIME_KEYFRAMES.find(kf => kf.hour === 0), // Midnight
  }

  const keyframe = modeMapping[mode] || modeMapping.light!

  const classMapping = {
    light: 'day',
    dark: 'night',
  }

  return {
    colors: keyframe.colors,
    phase: `${keyframe.label} (Fixed)`,
    className: classMapping[mode],
  }
}
