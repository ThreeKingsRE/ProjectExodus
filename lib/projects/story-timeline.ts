// A flip-through timeline block inside an initiative story. Write it as one
// paragraph (no blank lines inside) that starts with ":::timeline":
//
//   :::timeline
//   Card: Senior Vice President for Student Affairs
//   Asked: About a week later
//   Replied: December 7
//   Status: Replied
//   What we asked: For 30 minutes before the end of the semester.
//   What they said: "RIT does not have plans to ..."
//   Card: ...
//   :::
//
// "Card:" starts a card. Asked, Replied, Sent, Met and Date lines show as dates
// on the card's top row, Status as a badge. Any other "Label: text" line is a
// labeled part of the card; a part whose text starts with a quote mark shows
// as a quote. A line with no label continues the part above it. A line like
// "- 1 bedroom | $15,776" adds a row (name, value) to the part above it, so a
// list of prices reads as a short table instead of one long sentence.

export interface TimelineRow { name: string; value: string }
export interface TimelinePart { label: string; text: string; quote: boolean; rows?: TimelineRow[] }
export interface TimelineCard { title: string; dates: { label: string; value: string }[]; status: string | null; parts: TimelinePart[] }

const START = /^:::\s*timeline\b/i
const DATE_LABELS = new Set(['asked', 'replied', 'sent', 'met', 'date', 'when', 'read', 'seen'])
const LABELED = /^([A-Z][A-Za-z0-9'’ ,/&()-]{0,40}):\s+(.+)$/
const ROW = /^[-•]\s+(.+?)\s*\|\s*(.+)$/

export function isTimelineBlock(paragraph: string) {
  return START.test(paragraph.trim())
}

export function parseTimeline(paragraph: string): TimelineCard[] {
  const lines = paragraph.trim().split('\n').map(line => line.trim()).filter(Boolean)
  const cards: TimelineCard[] = []
  let card: TimelineCard | null = null
  for (const line of lines) {
    if (START.test(line) || line === ':::') continue
    const match = line.match(LABELED)
    if (match && match[1].toLowerCase() === 'card') {
      card = { title: match[2].trim(), dates: [], status: null, parts: [] }
      cards.push(card)
      continue
    }
    if (!card) continue
    if (match && DATE_LABELS.has(match[1].toLowerCase())) { card.dates.push({ label: match[1], value: match[2].trim() }); continue }
    if (match && match[1].toLowerCase() === 'status') { card.status = match[2].trim(); continue }
    if (match) {
      const text = match[2].trim()
      card.parts.push({ label: match[1], text, quote: /^["“]/.test(text) })
      continue
    }
    const last = card.parts[card.parts.length - 1]
    const row = line.match(ROW)
    if (row) {
      const part = last ?? { label: '', text: '', quote: false }
      if (!last) card.parts.push(part)
      part.rows = [...(part.rows ?? []), { name: row[1], value: row[2].trim() }]
      continue
    }
    if (last) last.text += `\n${line}`
    else card.parts.push({ label: '', text: line, quote: /^["“]/.test(line) })
  }
  return cards.filter(entry => entry.title)
}
