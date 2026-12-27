import 'server-only'
import type { PrismaClient } from '@prisma/client'
import { prisma as untyped } from '@/lib/db/prisma'
import { openJournal, sealJournal } from './crypto'
import { JOURNAL_KINDS, type JournalAnswers, type JournalEntryView, type JournalKind } from './shared'

const prisma = untyped as PrismaClient

/** Is this the "table isn't there yet" error (a preview database the new schema hasn't reached)? */
export function journalTableMissing(e: unknown) {
  return typeof e === 'object' && e !== null && (e as { code?: string }).code === 'P2021'
}

function view(row: { id: string; kind: string; ref: string | null; body: string; createdAt: Date }): JournalEntryView {
  const text = openJournal(row.body)
  let answers: JournalAnswers | null = null
  if (text) { try { answers = JSON.parse(text) } catch { answers = null } }
  return { id: row.id, kind: (JOURNAL_KINDS as readonly string[]).includes(row.kind) ? (row.kind as JournalKind) : 'note', ref: row.ref, answers, createdAt: row.createdAt.toISOString() }
}

/** One user's own entries, newest first. Always scoped by userId: nobody else can read them. */
export async function listJournal(userId: string, opts: { take?: number; ref?: string | null } = {}) {
  const rows = await prisma.journalEntry.findMany({
    where: { userId, ...(opts.ref ? { ref: opts.ref } : {}) },
    orderBy: { createdAt: 'desc' },
    take: Math.min(opts.take ?? 100, 500),
    select: { id: true, kind: true, ref: true, body: true, createdAt: true },
  })
  return rows.map(view)
}

export async function addJournal(userId: string, kind: JournalKind, answers: JournalAnswers, ref: string | null) {
  const row = await prisma.journalEntry.create({
    data: { userId, kind, ref, body: sealJournal(JSON.stringify(answers)) },
    select: { id: true, kind: true, ref: true, body: true, createdAt: true },
  })
  return view(row)
}

export async function countJournal(userId: string) {
  return prisma.journalEntry.count({ where: { userId } })
}

/** Deletes one of the user's own entries; returns false if it isn't theirs */
export async function deleteJournal(userId: string, id: string) {
  const r = await prisma.journalEntry.deleteMany({ where: { id, userId } })
  return r.count > 0
}
