import React from 'react'
import { NextRequest, NextResponse } from 'next/server'
import { renderToBuffer } from '@react-pdf/renderer'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'
import { summarize, type Answers } from '@/lib/projects/surveys'
import { summarizeImported, type ImportedResults } from '@/lib/projects/survey-import'
import { getProjectStanding, storedQuestions } from '@/lib/projects/surveys-server'
import { SurveyResultsPDF, type SurveyPdfData, type SurveyPdfResponse } from '@/lib/pdf/survey-results-template'

export const runtime = 'nodejs'

// Columns that only number or time a row; the time is used as the row's heading instead.
const TIME_COLUMN = /^(timestamp|submitted|submitted at|start time|completion time)$/i
const ID_COLUMN = /^(submission id|id)$/i

function answerText(value: unknown): string {
  if (value === undefined || value === null) return ''
  return Array.isArray(value) ? value.join(', ') : String(value)
}

function when(date: Date | string): string {
  return new Date(date).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/New_York' })
}

/** Rows of an imported results file (a linked Google or Microsoft Form) as PDF responses. */
function importedResponses(data: ImportedResults): SurveyPdfResponse[] {
  const timeCol = data.header.findIndex(h => TIME_COLUMN.test(h.trim()))
  return data.rows.map((row, i) => ({
    heading: `Response ${i + 1}${timeCol >= 0 && row[timeCol] ? `  ·  ${row[timeCol]}` : ''}`,
    answers: data.header
      .map((label, col) => ({ label, value: row[col] ?? '', col }))
      .filter(a => a.label && a.col !== timeCol && !ID_COLUMN.test(a.label.trim()))
      .map(({ label, value }) => ({ label, value })),
  }))
}

// GET - Download all results as a PDF (summary of each question, then every response)
export async function GET(_request: NextRequest, { params }: { params: Promise<{ projectId: string; surveyId: string }> }) {
  try {
    const session = await auth()
    if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
    const { projectId, surveyId } = await params
    const who = await getProjectStanding(projectId, session.user.id)
    if (!who?.canManage) return NextResponse.json({ success: false, error: 'Only the owner and admins can download responses.' }, { status: 403 })

    const survey = await prisma.projectSurvey.findFirst({
      where: { id: surveyId, projectId },
      include: {
        project: { select: { title: true } },
        responses: {
          select: { answers: true, createdAt: true, user: { select: { name: true } } },
          orderBy: { createdAt: 'asc' },
          take: 5000,
        },
      },
    })
    if (!survey) return NextResponse.json({ success: false, error: 'Survey not found.' }, { status: 404 })

    const imported = survey.externalUrl && survey.importedResults ? (survey.importedResults as unknown as ImportedResults) : null
    let data: SurveyPdfData
    if (survey.externalUrl) {
      if (!imported) return NextResponse.json({ success: false, error: 'No results have been brought in for this survey yet.' }, { status: 404 })
      data = {
        title: survey.title,
        initiative: survey.project?.title ?? '',
        description: survey.description,
        generatedAt: new Date(),
        responseCount: imported.rows.length,
        source: survey.resultsCsvUrl ? 'from the linked Google Sheet' : 'from the uploaded results file',
        summaries: summarizeImported(imported, 0),
        responses: importedResponses(imported),
      }
    } else {
      const questions = storedQuestions(survey.questions)
      const responses = survey.responses as { answers: unknown; createdAt: Date; user: { name: string | null } | null }[]
      data = {
        title: survey.title,
        initiative: survey.project?.title ?? '',
        description: survey.description,
        generatedAt: new Date(),
        responseCount: responses.length,
        source: survey.anonymous ? 'anonymous' : 'collected on Projxodus',
        summaries: summarize(questions, responses, 0),
        responses: responses.map((r, i) => {
          const answers = (r.answers && typeof r.answers === 'object' ? r.answers : {}) as Answers
          const who = survey.anonymous ? '' : `  ·  ${r.user?.name || 'Guest'}`
          return {
            heading: `Response ${i + 1}  ·  ${when(r.createdAt)}${who}`,
            answers: questions.map(q => ({ label: q.label, value: answerText(answers[q.id]) })),
          }
        }),
      }
    }

    const pdf = await renderToBuffer(<SurveyResultsPDF data={data} />)
    const filename = `${survey.title.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase() || 'survey'}-results.pdf`
    return new NextResponse(new Uint8Array(pdf), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Cache-Control': 'no-store',
      },
    })
  } catch (error) {
    console.error('Error making survey PDF:', error)
    return NextResponse.json({ success: false, error: 'Failed to make the PDF.' }, { status: 500 })
  }
}
