# Projxodus Kids: written information security program and retention policy

COPPA (16 CFR 312.8 and 312.10, as amended in 2025) asks every operator of a site for children
under 13 to keep a written security program and a written retention policy. This is ours.

## Who is responsible

The site owner coordinates this program. Admin access to the database (Neon) and hosting (Vercel)
is limited to the owner. Review this document at least once a year and after any change to what
kids' data we keep.

## What we keep and why

| Data | Why | Kept until |
| --- | --- | --- |
| Grown-up's verified email (existing account) | Ask for and confirm consent | The grown-up deletes their account |
| Family classroom name, family code | Kids find their family to sign in | Consent is taken back, or the grown-up's account is deleted |
| Kid nickname, level, animal picture, PIN hash | Sign the kid in, show their level | The kid is deleted, consent is taken back, or 12 months with no sign-in |
| Lessons and quizzes finished | Stars for the kid, progress for the grown-up | Same as the kid |
| Plan items (lesson, due day, note) | The homeschool plan | Removed by the grown-up, or with the family |
| One-time sign-in links (hashed) | Sign a kid in on a device | Used, or 10 minutes (purged daily) |
| Unconfirmed consent requests | Waiting for the parent's email click | 14 days |

The daily cron (`/api/admin/purge-deletions` → `lib/kids/retention.ts`) applies the time limits.

## Safeguards

- Kids' data is only in the app database; no third party receives it. No ads or analytics on kids pages.
- Kid sessions: separate signed, host-only, HttpOnly, Secure, SameSite=Strict cookie; server re-checks the session version on every data read or write.
- PINs hashed with bcrypt; wrong-PIN pauses; per-IP rate limits on every sign-in step.
- Tokens (consent, sign-in links) are random 256-bit values; only their SHA-256 is stored.
- Every change requires a same-origin request; grown-up APIs refuse the kids domain.
- No free text from kids; grown-up notes are limited to 200 characters and shown only to their own kids.
- Lesson HTML is filtered (no links, scripts, frames, handlers).

## Risks to recheck each year

- Someone guesses a family code (mitigated: 31^8 combinations, rate limits).
- A shared family device stays signed in (mitigated: 7-day session, sign out on My Stars, sign out everywhere).
- New features that let kids create content or contact anyone: these need a new consent method and moderation before launch.
- Third-party requests from kids' devices (Google Fonts today): self-host before inviting families.

## If something goes wrong

Take the kids pages offline (remove the kids.projxodus.com domain in Vercel), rotate `KIDS_SESSION_SECRET`
(or `AUTH_SECRET`) to end all kid sessions, find out what happened, and tell affected parents by email.
