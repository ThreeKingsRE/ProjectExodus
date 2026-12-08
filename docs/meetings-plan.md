# Meetings: government meetings, added by members

Owner direction (Dec 8, 2026): Projxodus no longer scans, scrapes or imports government
calendars, at all. Every meeting comes from a member, added from the schedule or notice the
town posts. The page says so plainly and asks members to contribute: each meeting a member
adds shows up for everyone following that place. User-sourced, so it stays credible; the
database grows by members' own choice.

(Earlier, Nov 2026: one hub for town hall / board / council meetings, its own menu item.)

## Decisions
- **Members only**: no code reads other websites for meetings. No cron, no "Find it for me",
  no paste-a-calendar-link. A test (`scripts/meetings.test.mjs`) fails if a fetcher or an
  import cron comes back.
- **Personal calendar**: a blank canvas each member fills by following places (saved to their
  account). Visitors see a default: federal holidays (plus Election Day) and federal meetings.
- **Past meetings**: links (agenda, minutes, recording, official page) plus member notes. We
  link to official files, never host or copy them.
- **Links**: same safety rule as Discussions (meeting platforms, .gov, known town-meeting sites).

## Built
- Directory: ~39,000 governments from the Census reference files: 57 states/territories,
  3,116 counties, 19,558 incorporated places, 16,236 towns/townships. Loaded once by
  `scripts/seed-meetings.ts`; the live site never downloads it.
- Search by name, "brighton ny", "monroe county new york"; browse state > county > place.
- Personal calendar (month grid + day list + coming up), federal holidays toggle.
- Place pages: Upcoming / Past, follow, add a meeting (one-off or a repeating schedule like
  "2nd Wednesday at 6 PM", or a draft read from a screenshot of a public notice), fill in a
  missing minutes/recording link, member notes.
- Reminders: per-place bell + the day of / day before / week before + optional email; daily
  sweep (`/api/meetings/reminders`, needs `CRON_SECRET`), deduped. This is the only cron.
- Phone calendar: secret subscribe link (Apple/Google) whose events carry alarms.
- "These meetings come from members like you" card with real counts (meetings added by
  members, upcoming, places with meetings).
- Meetings imported before Dec 8, 2026 stay, marked "Imported from an official calendar".
  They are not refreshed.

## Cost and crawlers
- Place pages are cached for a week and rebuilt only when a member changes that place
  (and its county and state, whose lists count meetings).
- State and county pages link only the places inside that have meetings. "Show all" loads the
  full list in the browser from `/api/meetings/places?within=`, which robots.txt keeps
  crawlers out of. Empty places are `noindex`. This stops crawlers walking ~39,000 empty pages.
- Heavy AI/SEO crawlers are kept off `/meetings/` in `app/robots.ts`.

## Next
- Report wrong info; verified-organizer badges; "claim this town".
- Real push notifications (needs a service worker, VAPID keys, and an installed home-screen app on iPhone).

## Limits to know
- A town has meetings only once a member adds them.
- All meeting links (join, agenda, minutes, recording): any public https site; no shorteners, IP addresses or logins in links. Join links show to signed-in members only.
- Time zones default to the state's main zone; a few states are split (TN, KY, ...).
