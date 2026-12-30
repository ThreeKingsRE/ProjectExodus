/**
 * Projxodus Kids accessibility helpers ("Helpers" in the header). Each setting is kept on the
 * device only and applied as a data attribute on <html>, so app/kids/kids.css can change the
 * whole kids site at once. Defaults follow the device: reduced motion and more contrast are on
 * when the device asks for them.
 */
export interface KidsA11y {
  size: 100 | 125 | 150 | 200 // text size, percent
  easyFont: boolean // easy-read letters (Verdana-style, open shapes)
  spacing: boolean // extra letter, word and line spacing (WCAG 1.4.12)
  contrast: boolean // black and white, thick outlines
  calm: boolean // no moving or decorative pictures, plain background
  ruler: boolean // a reading strip that follows the finger or mouse
  tapToHear: boolean // tap any words to hear them read aloud
  bigButtons: boolean
  rate: number // read-aloud speed, 0.5 to 1.5
}

export const A11Y_DEFAULTS: KidsA11y = {
  size: 100, easyFont: false, spacing: false, contrast: false, calm: false, ruler: false, tapToHear: false, bigButtons: false, rate: 0.9,
}

export const A11Y_KEY = 'kx_a11y'

export function readA11y(): KidsA11y {
  try {
    const v = JSON.parse(localStorage.getItem(A11Y_KEY) || 'null')
    if (v && typeof v === 'object') return { ...A11Y_DEFAULTS, ...v }
  } catch {}
  return { ...A11Y_DEFAULTS }
}

export function applyA11y(s: KidsA11y) {
  const d = document.documentElement
  d.dataset.kxSize = String(s.size)
  const flags: (keyof KidsA11y)[] = ['easyFont', 'spacing', 'contrast', 'calm', 'ruler', 'tapToHear', 'bigButtons']
  for (const f of flags) {
    const attr = `kx${f[0].toUpperCase()}${f.slice(1)}`
    if (s[f]) d.dataset[attr] = '1'
    else delete d.dataset[attr]
  }
}

export function saveA11y(s: KidsA11y) {
  try { localStorage.setItem(A11Y_KEY, JSON.stringify(s)) } catch {}
  applyA11y(s)
  window.dispatchEvent(new CustomEvent('kx-a11y', { detail: s }))
}

/** Runs before the page paints (app/kids/layout.tsx), so saved helpers never flash off. */
export const A11Y_BOOT_SCRIPT = `(function(){try{var s=JSON.parse(localStorage.getItem('${A11Y_KEY}')||'null');if(!s)return;var d=document.documentElement;if(s.size)d.dataset.kxSize=String(s.size);['easyFont','spacing','contrast','calm','ruler','tapToHear','bigButtons'].forEach(function(f){if(s[f])d.dataset['kx'+f[0].toUpperCase()+f.slice(1)]='1'})}catch(e){}})();`

/** Read words aloud with the device's own voice, at the speed the kid picked. */
export function kidsSpeak(text: string, opts: { lang?: string; rate?: number; onBoundary?: (charIndex: number) => void; onEnd?: () => void } = {}) {
  const synth = typeof window !== 'undefined' ? window.speechSynthesis : undefined
  if (!synth || !text.trim()) return null
  const u = new SpeechSynthesisUtterance(text)
  u.lang = opts.lang || document.documentElement.lang || 'en'
  u.rate = opts.rate ?? readA11y().rate
  if (opts.onBoundary) u.onboundary = e => { if (!e.name || e.name === 'word') opts.onBoundary!(e.charIndex) }
  if (opts.onEnd) u.onend = opts.onEnd
  synth.cancel()
  synth.speak(u)
  return u
}

/** Tell screen readers about something that happened (a star earned, a page turned). */
export function announce(message: string) {
  const el = document.getElementById('kids-announcer')
  if (!el) return
  el.textContent = ''
  setTimeout(() => { el.textContent = message }, 50)
}
