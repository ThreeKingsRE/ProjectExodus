// Gives every page under app/ its own link-preview picture route (opengraph-image.tsx),
// so a shared link shows a screenshot of the page it opens. Run after adding a page:
//   node scripts/link-previews/write-image-routes.mjs
// Files it wrote before are rewritten; a hand-written opengraph-image.tsx (one without the
// marker line) is left alone. scripts/link-previews.test.mjs fails when a page has none.
import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

export const MARKER = '// Link preview: written by scripts/link-previews/write-image-routes.mjs'
const APP = join(process.cwd(), 'app')

/** Folders under app/ that hold a page.tsx, except the admin area */
export function pageFolders(dir = APP) {
  const found = []
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (!statSync(full).isDirectory()) continue
    if (name === 'api' || name === 'admin' || name.startsWith('_') || name.startsWith('@')) continue
    if (existsSync(join(full, 'page.tsx'))) found.push(full)
    found.push(...pageFolders(full))
  }
  return found
}

/** URL path of a folder, with [param] segments turned into template parts: app/a/[slug] -> /a/${p.slug} */
export function routeOf(folder) {
  const rel = relative(APP, folder).split(sep).filter((s) => s && !/^\(.*\)$/.test(s))
  const params = []
  const parts = rel.map((s) => {
    const m = /^\[(\.\.\.)?([A-Za-z0-9_]+)\]$/.exec(s)
    if (!m) return s
    params.push(m[2])
    return m[1] ? `\${[p.${m[2]}].flat().join('/')}` : `\${p.${m[2]}}`
  })
  return { path: `/${parts.join('/')}`, params }
}

function fileFor(folder) {
  const { path, params } = routeOf(folder)
  const head = `${MARKER}
import { linkPreview } from '@/lib/link-previews/image'

export const alt = 'A look at this page on Project Exodus'
export const size = { width: 1200, height: 630 }
// Fetch the newest screenshot at most every 6 hours
export const revalidate = 21600
`
  if (!params.length) {
    return `${head}
export default function Image() {
  return linkPreview('${path}')
}
`
  }
  const type = `{ ${params.map((n) => `${n}: string`).join('; ')} }`
  return `${head}
// Drawn on first use, then cached, instead of one per page at build time
export async function generateStaticParams() {
  return []
}

export default async function Image({ params }: { params: Promise<${type}> }) {
  const p = await params
  return linkPreview(\`${path}\`)
}
`
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split(sep).join('/'))) {
  let written = 0
  let kept = 0
  for (const folder of [APP, ...pageFolders()]) {
    if (!existsSync(join(folder, 'page.tsx'))) continue
    const target = join(folder, 'opengraph-image.tsx')
    if (existsSync(target) && !readFileSync(target, 'utf8').startsWith(MARKER)) { kept++; continue }
    writeFileSync(target, fileFor(folder))
    written++
  }
  console.log(`Wrote ${written} link-preview routes; kept ${kept} hand-written ones.`)
}
