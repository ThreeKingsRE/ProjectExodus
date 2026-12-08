// One-time (and safe to repeat) set-up for Meetings on a new database: the Census
// directory of places (states, counties, cities, towns, townships) and the federal
// row. This is the list of places members add meetings to; it holds no meetings.
// The live site never downloads it: run this by hand when a database is empty.
//   npm run meetings:seed
import { prisma } from '@/lib/db'
import { CENSUS_BASE, CENSUS_FILES, buildDirectory } from '@/lib/meetings/directory'
import { ensureFederal } from '@/lib/meetings/server'

const get = async (file: string) => {
  const res = await fetch(CENSUS_BASE + file, { signal: AbortSignal.timeout(30000), cache: 'no-store' })
  if (!res.ok) throw new Error(`Census file ${file}: ${res.status}`)
  return res.text()
}

async function main() {
  const [states, counties, places, cousubs] = await Promise.all([get(CENSUS_FILES.states), get(CENSUS_FILES.counties), get(CENSUS_FILES.places), get(CENSUS_FILES.cousubs)])
  const rows = buildDirectory({ states, counties, places, cousubs })
  let added = 0
  for (let i = 0; i < rows.length; i += 2000) {
    const r = await prisma.jurisdiction.createMany({ data: rows.slice(i, i + 2000), skipDuplicates: true })
    added += r.count
  }
  console.log(`Directory: ${rows.length} places, ${added} added`)
  await ensureFederal()
}

main().catch((e) => { console.error(e); process.exitCode = 1 }).finally(() => prisma.$disconnect())
