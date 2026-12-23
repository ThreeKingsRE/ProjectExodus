# Initiative platform roadmap

Status: build order items 1 to 4 are built and live (visibility levels, roles, meetings and RSVPs, polls, volunteering, levels, review flow, change log, decisions, templates, email notifications and preferences, meeting reminders, section comments, report button and moderation).

Also live: emails for public decisions and changes, share cards, comment replies and manager notifications on story sections.

Built, on the preview, waiting for approval:

- The weekly summary email (one email on Monday instead of one per update; each person chooses it per initiative, and nobody is switched over).
- Replies on file and timeline comments, notices about them, and initiative notices in the site's bell (they used to be saved where nothing showed them). Everyone in a conversation hears about a reply, not only the person who started it.

- The new initiative workspace (Stef, Dec 22), which works like myCourses. Home is a dashboard of cards each person arranges: hold and drag to swap two cards, or use Customize to resize, add, remove and start over. The owner can set the starting layout for the team. Twelve tabs became seven with pages under them (Home, Files, Calendar, Discuss, People, Learn, About), and Settings now holds each person's own email choices. Followers and visitors only get the tabs they can use. Switch: `lib/projects/workspace-release.ts`.
- Initiative, event and seller product addresses send only what the page needs, which also makes them smaller.
- Adding and editing files works again (every save failed since Dec 14, because the request was read twice).
- The database can sleep: public pages keep their copy for hours instead of 5 to 10 minutes, and any change clears it at once (`lib/projects/public-cache.ts`). A new write that shows on a public page must call `publicPageChanged`.
- Less Vercel use: the link-preview screenshot job makes about half the requests per page and keeps pictures that can't have changed; the shop pages that are switched off go home before loading anything.

Live since December 23: the new initiative workspace, the Monday summary email, and notices for replies, join requests and report decisions.

Still open: the Stakeholder donation rule below.

Moderation principle: only conduct is acted on (threats, illegal content, harassment, scams, copyright, spam). Criticism and disagreement are never grounds for removal.

## Vision

A flexible open workshop for any initiative: a community project, a campaign, a startup, a nonprofit. Owners decide what the public sees. The public can follow, comment, criticize, vote, volunteer and donate, then continue to the owner's socials. The page is a revolving door, not a stop.

## Decisions so far

- Audience: all of them, one flexible platform, with templates per type.
- Naming: keep "Initiative".
- Visibility: per item, with levels Draft, Team, Followers, Public.
- Launch mode: owner chooses per initiative (private until published, or public from day one).
- Donations: link out only. The owner pastes their own donation link. The platform holds no money.
- Safety: light touch (report button, basic moderation, owners responsible for their content).
- Voting: followers only. Owners can choose per poll.
- Followers earn standing by contributing (work, design, feedback, discussion, interaction, donation). Levels: Viewer, Follower, Builder, Stakeholder. Shown as a level, never as a dollar amount.
- Donations count the same as work and earn points. A confirmed donor becomes a Stakeholder automatically. The owner confirms link out donations, since the platform does not hold the money.
- Files: clicking an item's title opens the real file. The owner sets, per person, View, Edit (change and replace the file) or Manage (also change visibility). Every edit and replacement is saved as a version.
- Socials: owners just paste a link per platform (Facebook, Instagram, X, YouTube, LinkedIn, TikTok, website) and visitors see proper icons. No account connecting.
- Tagged work: every edit, comment, uploaded design and meeting attended is tagged to the person, with the exact before and after one click away.
- Meetings: no cap on points, attending counts. The host pastes a Zoom, Meet, Teams, Discord or Slack link, or an address for in person, plus a date. The public sees the date. An RSVP is enough to count as taking part, adds the meeting to the person's own Project Exodus calendar and records it on their profile. Calendar file download for Google, Apple and Outlook.
- Review: items can be reviewed with approve, request changes and comment. Owner sets how many approvals an item needs before it can be Public.
- Starting an initiative: templates (Campaign, Community Project, Startup, Nonprofit), a short guided setup, or a blank page.
- Optional features hidden by default: Learning modules, Ask Sage, Subgroups (reframed as internal Teams).

## Build order

1. Visibility levels on every item, followers, and the social links bar.
2. Share cards, polls (followers only), section comments, volunteer sign-up, pledges and RSVPs.
3. Review and approval flow, change log, decisions page, contribution levels.
4. Templates and guided setup.

## Open questions

- Which contributions earn points, and how many (owner configurable defaults).
- Level thresholds (the names are decided).
- How the owner confirms a link out donation, and whether a minimum amount makes someone a Stakeholder (otherwise a tiny donation buys the same influence as months of work).
- Campaigns: optional "paid for by" line and terms note. Needs a lawyer's review before real campaigns launch. This is not legal advice.

## Keep unchanged

Privacy rules stay as they are: public visitors see only what is Public, members unlock team items, team only items stay locked for everyone else.
