/**
 * The parental notice for Projxodus Kids (COPPA, 16 CFR 312.4 and 312.5). The parent reads
 * this before asking for consent; the same text is in the consent email and at /kids/privacy.
 * Bump NOTICE_VERSION whenever what we collect or how we use it changes: families who agreed to
 * an older version are asked again.
 *
 * OWNER TO FILL IN before go-live (docs/owner-todo.md): the operator's legal name, mailing address
 * and phone number. COPPA requires them in the notice. Until they are set the notice says so.
 */
export const NOTICE_VERSION = '2026-12-27'

export const OPERATOR = {
  name: process.env.KIDS_OPERATOR_NAME?.trim() || 'Project Exodus (Projxodus)',
  address: process.env.KIDS_OPERATOR_ADDRESS?.trim() || '',
  phone: process.env.KIDS_OPERATOR_PHONE?.trim() || '',
  email: process.env.KIDS_OPERATOR_EMAIL?.trim() || 'accounts@projxodus.com',
}

/** Days a family's consent request waits before we delete it (and the parent's request). */
export const PENDING_CONSENT_DAYS = 14
/** A kid profile with no sign-in for this long is deleted, with its progress. */
export const INACTIVE_KID_MONTHS = 12

export const NOTICE_SECTIONS: { heading: string; points: string[] }[] = [
  {
    heading: 'What we collect about your kids',
    points: [
      'A first name or nickname you choose (never a full name).',
      'Their reading level: Sprouts (ages 6 to 10) or Trailblazers (ages 11 to 13). No birthday.',
      'A picture they pick from our list of animal pictures. Kids can never upload photos.',
      'A 4-digit PIN you set, stored only as a scrambled hash.',
      'Which lessons and quizzes they finish, and when.',
      'What you write yourself: your classroom plan (with any note for your kids, which they see) and your private teaching notes about each kid (only you see these).',
      'A sign-in cookie on their device, used only to keep them signed in.',
      'Not collected: what kids write in their Grow Book (their goals, what they learned and what they will try next) stays only on the device they use. It is never sent to us, and clearing the browser erases it.',
    ],
  },
  {
    heading: 'What kids can never do on Projxodus Kids',
    points: [
      'Send or receive messages, chat, comment or post anything other people can see.',
      'Have a public profile, follow people, or be found in a search.',
      'Talk to any parent account. Parent accounts cannot sign in to the kids site at all.',
      'See ads. We show no advertising and use no outside tracking or analytics on the kids site.',
    ],
  },
  {
    heading: 'How we use it, and who sees it',
    points: [
      'Only to run the site for your family: sign your kids in, save their stars and show you their progress.',
      'Only you (the parent who created the family) can see your kids and their progress.',
      'We do not sell, share or disclose your kids\u2019 information to anyone. Our hosting and database companies store it for us and may not use it for anything else.',
      'We collected your email address to ask for and confirm your consent.',
    ],
  },
  {
    heading: 'Your choices',
    points: [
      'You can see everything we keep about each kid on your Kids page.',
      'You can change it, reset a PIN, delete a note, or delete a kid (with all their progress and notes) at any time.',
      'You can take back your consent at any time. We then delete your whole family classroom and every kid in it.',
      'You can agree to us collecting this information without agreeing to any sharing: we do not share it.',
    ],
  },
  {
    heading: 'How long we keep it',
    points: [
      `A consent request that is not confirmed within ${PENDING_CONSENT_DAYS} days is deleted.`,
      `A kid who has not signed in for ${INACTIVE_KID_MONTHS} months is deleted, with their progress.`,
      'One-time sign-in links are deleted when used or after 10 minutes.',
      'Everything is deleted when you delete it, take back consent, or delete your own account.',
    ],
  },
]

export function operatorLines(): string[] {
  const lines = [OPERATOR.name]
  lines.push(OPERATOR.address || 'Mailing address: being added before launch')
  if (OPERATOR.phone) lines.push(`Phone: ${OPERATOR.phone}`)
  lines.push(`Email: ${OPERATOR.email}`)
  return lines
}

function esc(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

export function buildConsentEmail(confirmUrl: string, noticeUrl: string, classroomName: string | null) {
  const subject = 'Please confirm parental consent for Projxodus Kids'
  const intro = `Someone signed in to your Project Exodus account asked to set up ${classroomName ? `"${classroomName}", ` : ''}a family classroom on Projxodus Kids, our learning playground for kids 13 and under. US law (COPPA) asks us to get a parent's or guardian's consent first.`
  const text = [
    intro,
    '',
    ...NOTICE_SECTIONS.flatMap(s => [s.heading, ...s.points.map(p => `- ${p}`), '']),
    `If you are this child's parent or legal guardian and you agree, confirm here (the link works for ${PENDING_CONSENT_DAYS} days):`,
    confirmUrl,
    '',
    `If you did not ask for this, ignore this email. Nothing is set up, and we delete the request after ${PENDING_CONSENT_DAYS} days.`,
    '',
    `Full children's privacy notice: ${noticeUrl}`,
    '',
    ...operatorLines(),
  ].join('\n')
  const html = `<div style="font-family:Arial,sans-serif;line-height:1.5;max-width:560px">
<h2>Confirm parental consent for Projxodus Kids</h2>
<p>${esc(intro)}</p>
${NOTICE_SECTIONS.map(s => `<h3 style="margin-bottom:4px">${esc(s.heading)}</h3><ul>${s.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>`).join('\n')}
<p>If you are this child's parent or legal guardian and you agree, confirm here (the link works for ${PENDING_CONSENT_DAYS} days):</p>
<p><a href="${esc(confirmUrl)}" style="display:inline-block;padding:10px 16px;background:#2f6b3c;color:#fff;text-decoration:none;border-radius:6px">I'm the parent or guardian, and I agree</a></p>
<p style="font-size:13px;color:#555">If you did not ask for this, ignore this email. Nothing is set up, and we delete the request after ${PENDING_CONSENT_DAYS} days.</p>
<p style="font-size:13px"><a href="${esc(noticeUrl)}">Read the full children's privacy notice</a></p>
<p style="font-size:12px;color:#555">${operatorLines().map(esc).join('<br>')}</p>
</div>`
  return { subject, text, html }
}

/** The "plus" in email plus: a second email after consent, saying how to take it back. */
export function buildConsentConfirmedEmail(manageUrl: string) {
  const subject = 'Your Projxodus Kids consent is confirmed'
  const text = [
    'Thanks. You confirmed parental consent for Projxodus Kids, so you can now add your kids.',
    '',
    'If this was not you, or you change your mind, you can take back consent at any time. We then delete your family classroom and every kid in it:',
    manageUrl,
    '',
    ...operatorLines(),
  ].join('\n')
  const html = `<div style="font-family:Arial,sans-serif;line-height:1.5;max-width:560px">
<h2>Consent confirmed</h2>
<p>Thanks. You confirmed parental consent for Projxodus Kids, so you can now add your kids.</p>
<p>If this was not you, or you change your mind, you can take back consent at any time. We then delete your family classroom and every kid in it.</p>
<p><a href="${esc(manageUrl)}">Manage or take back consent</a></p>
<p style="font-size:12px;color:#555">${operatorLines().map(esc).join('<br>')}</p>
</div>`
  return { subject, text, html }
}
