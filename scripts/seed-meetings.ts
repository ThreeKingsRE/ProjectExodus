// One-time (and safe to repeat) set-up for Meetings: the Census directory of
// places, the federal row and the built-in calendars in lib/meetings/known.ts.
// Pages used to check all of this on every view; now they check once per server
// instance, and this script does the work up front.
//   npm run meetings:seed
import { prisma } from '@/lib/db'
import { seedDirectory, ensureFederal, ensureKnownSources } from '@/lib/meetings/server'

async function main() {
  const { total, added } = await seedDirectory()
  console.log(`Directory: ${total} places, ${added} added`)
  await ensureFederal()
  console.log(`Built-in calendars added: ${await ensureKnownSources()}`)
}

main().catch((e) => { console.error(e); process.exitCode = 1 }).finally(() => prisma.$disconnect())
