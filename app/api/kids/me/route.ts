import { json, readKid } from '@/lib/kids/http'

// Who is signed in on the kids site, from the signed cookie alone (no database read).
export async function GET() {
  const kid = await readKid()
  if (!kid) return json({ signedIn: false })
  return json({ signedIn: true, nickname: kid.nick, avatar: kid.av, level: kid.lvl })
}
