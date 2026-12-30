# Projxodus Kids (kids.projxodus.com)

**Status (Dec 23, 2026):** built and tested locally; preview only. Not live until the owner says yes.

A learning playground for kids 6 to 13 and the grown-ups who learn with them, built from the same
books as projxodus.com (the Elementary and Middle School editions). Same look as the main site
(sky, branches, theme colors, leaf and wordmark) with a little whimsy: a KIDS badge, sticker cards,
floating suns and clouds, stars and trophies, big buttons for iPads.

## What's built

| Where | What |
| --- | --- |
| `app/kids/*` | The kids site: playground home, explorer levels (Sprouts 6-10, Trailblazers 11-13), six worlds, lessons one page at a time with "Read to me", "Draw it!" boxes, a star per page and a quiz trophy per module, sign-in, My Stars, For grown-ups, kids' privacy notice |
| `app/my/kids` | Grown-ups' Kids page on the main site: parental consent, add kids, sign-in links, new PIN, unpause, sign out everywhere, delete; homeschool **Classroom plan** (lessons per kid or every kid, due day, note, progress per kid); take back consent |
| `app/api/kids/*` | Kid sign-in (family code, picture, PIN; one-time link), progress, plan; grown-up APIs |
| `prisma/schema.prisma` | 5 new tables: KidsFamily, KidAccount, KidSignInToken, KidLessonProgress, KidAssignment. Nothing existing changes |
| `next.config.ts` | On kids.projxodus.com every page address goes to its `/kids` twin; with `NEXT_PUBLIC_KIDS_ORIGIN` set, projxodus.com/kids pages move to the kids domain |
| `components/layout/MainLayoutWrapper.tsx` | Kids pages get the kids header and footer; no Sage, menus, notifications or social features |
| `app/learn/topics/[slug]` | Elementary and Middle School readers on the main site see "This book has a kids' edition" with links to it and to Set up my kids |
| `lib/kids/retention.ts` | Retention policy, run by the daily purge cron |

Kids' lessons stay readable on the main site, as before. On the kids site anyone can read; signing in
saves stars and shows the plan from the kid's grown-up. (To require sign-in for every lesson later,
gate `LessonPlayer`.)

## How accounts work (safety by design)

- **No adult accounts on the kids site.** The kids domain has only kid sign-in. Grown-up APIs refuse to answer on it.
- **No self sign-up for kids.** A grown-up with a verified email on the main site confirms parental consent, then creates each kid.
- **Verifiable parental consent: "email plus"** (16 CFR 312.5(b)(2)(vi)), allowed because we never disclose kids' information: notice shown, consent link emailed to the verified address, link opened, then a second email confirming consent and saying how to take it back. No kid can be added before that.
- **Minimal data:** nickname (letters only, 20 max), Sprouts or Trailblazers (no birthday), a preset animal picture (no uploads), a bcrypt PIN, lessons finished. No email, last name, photo, location or free text from kids.
- **No contact surfaces at all:** no messages, chat, comments, posts, profiles, search, follows, leaderboards. Only a kid's own grown-up sees them. A grown-up's note on the plan reaches only their own kids.
- **Sign-in:** family code (8 characters, about 1 trillion combinations) → tap picture → 4-digit PIN. 5 wrong PINs pause for 15 minutes; 10 pause until the grown-up unpauses. Rate limits per IP on every step. One-time sign-in links (10 min, single use, token in the `#fragment` so it never reaches logs).
- **Separate session:** own cookie (`__Host-kx_session`), host-only, HttpOnly, Secure, SameSite=Strict, signed with its own derived key, 7 days. "Sign out everywhere" and any PIN/profile change end all sessions.
- **Same-origin checks** on every change; lesson HTML stripped of links, scripts, frames and handlers.
- **No ads, no outside analytics** on the kids pages.

## Accessibility (Stef, Dec 24: "a lot of accessibility features" for every kind of disability)

Goal: WCAG 2.2 AA everywhere on the kids site, plus more where kids need it. `/kids/accessibility` explains it to families.

- **Helpers** button in every kids header (`components/kids/a11y/KidsHelpers.tsx`, `lib/kids/a11y.ts`), kept on the device: text size up to 200% (rem-based, still reflows on phones), easy-read letters, more spacing (WCAG 1.4.12), high contrast (black, white, yellow), Calm mode (no motion or decorations), Bigger buttons (64 px), Tap to hear (tap any words to hear them), a reading strip, and read-aloud speed. Device settings for reduced motion and more contrast are followed by default.
- **Blind and low vision:** skip link, landmarks, labelled controls, decorative emoji hidden from screen readers, alt text on every book picture, announcements for stars and page turns, strong focus outlines, keyboard arrows in the book reader.
- **Deaf and hard of hearing:** no sound-only content. Read-aloud always has the words on screen, lit up word by word in books. Future recorded readings must keep the page text as their transcript (`BookPage.audio`).
- **Learning differences:** one page at a time, the same controls in the same places, picture helpers beside words, adjustable pace, no time limits.
- **Beyond AA:** 48 px targets (AA asks 24 px), Tap to hear, reading strip, Calm mode.
- Still to check before launch: an automated scan (axe) and a real test with VoiceOver on an iPad and TalkBack on an Android phone; contrast of each day/night theme color on the kids cards.

## Why adults can't pose as kids

Kids can read everything without an account. A kid account exists only when a grown-up with a verified email confirms parental consent and creates it, so nobody can sign up as a kid. Kid accounts can't message, post, follow or be found, and grown-up accounts can't sign in on the kids site. An adult who got a kid's family code and PIN would still find no one to contact.

## Mascot

Placeholder only (`components/kids/Mascot.tsx`, a sprout). Stef is asking an artist friend to design it.

## Domain: nothing to buy

kids.projxodus.com is a subdomain of projxodus.com, which is already owned. projxodus.com's DNS is at
GoDaddy (nameservers ns33/ns34.domaincontrol.com). To connect it:

1. Vercel → project-exodus → Settings → Domains → Add `kids.projxodus.com` (Claude can do this at go-live).
2. GoDaddy → projxodus.com → DNS → Add record: Type **CNAME**, Name **kids**, Value **cname.vercel-dns.com** (Vercel's domain page may show a project-specific value; use that one if shown), TTL default.
3. Vercel env var `NEXT_PUBLIC_KIDS_ORIGIN` = `https://kids.projxodus.com` (Production), then redeploy (Claude can do this at go-live).

Vercel issues the HTTPS certificate on its own once the record resolves.

## Go-live checklist (owner's yes first)

1. Fill in the operator's legal name, mailing address and phone for the COPPA notice: Vercel env `KIDS_OPERATOR_NAME`, `KIDS_OPERATOR_ADDRESS`, `KIDS_OPERATOR_PHONE` (and `KIDS_OPERATOR_EMAIL` if not accounts@projxodus.com). COPPA requires them.
2. Merge the PR. The production build runs `prisma db push`, which adds the 5 tables.
3. Domain steps above.
4. `CRON_SECRET` set in Vercel (already on the owner's list) so the retention policy runs daily.
5. Optional, recommended before inviting families: a lawyer's read of the notice; self-host the Google Fonts so kids' devices don't contact Google.

## Later (not built)

- **Teachers and co-ops:** a second grown-up per family, and teacher classrooms under COPPA's school-authorization route, with each teacher approved by an admin and a verified school email.
- **Stronger consent** (payment card check, ID plus face match, or a provider like PRIVO or k-ID) if any feature ever shares or shows kids' information.
- **Main site age gate:** ask "Are you 13 or older?" at sign-up and send younger kids to the kids site.
- Printable worksheets per module; offline reading.

## Sources

- COPPA Rule, 16 CFR Part 312, consent methods: https://www.law.cornell.edu/cfr/text/16/312.5
- FTC final rule amendments, Apr 22, 2025 (compliance by Apr 22, 2026): https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule
- Summary of the 2025 amendments (security program, retention policy, new consent methods): https://www.hunton.com/privacy-and-cybersecurity-law-blog/ftc-publishes-final-coppa-rule-amendments
- FTC, Complying with COPPA: FAQs: https://ftc.gov/tips-advice/business-center/guidance/complying-coppa-frequently-asked-questions
- UK ICO Age Appropriate Design Code (high privacy by default, no nudges, data minimisation): https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/code-standards/

Decided 2026-11-19: kids.projxodus.com (projxodus.kids.com isn't possible: kids.com belongs to someone else).
