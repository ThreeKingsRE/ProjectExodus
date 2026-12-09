import React from 'react'
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer'
import type { QuestionSummary } from '@/lib/projects/surveys'

// A printable copy of a survey's results: a summary of each question, then
// every response in full. Made for saving or attaching to an email.

export interface SurveyPdfResponse {
  heading: string
  answers: { label: string; value: string }[]
}

export interface SurveyPdfData {
  title: string
  initiative: string
  description?: string | null
  generatedAt: Date
  responseCount: number
  source: string
  summaries: QuestionSummary[]
  responses: SurveyPdfResponse[]
}

const colors = { primary: '#1e293b', secondary: '#64748b', text: '#334155', accent: '#10b981', border: '#e2e8f0', bar: '#d1fae5' }

const styles = StyleSheet.create({
  page: { paddingTop: 44, paddingBottom: 52, paddingHorizontal: 44, fontFamily: 'Helvetica', fontSize: 10, color: colors.text },
  header: { marginBottom: 18, paddingBottom: 10, borderBottom: `2 solid ${colors.accent}` },
  initiative: { fontSize: 9, color: colors.secondary, marginBottom: 4, textTransform: 'uppercase' },
  title: { fontSize: 20, fontFamily: 'Helvetica-Bold', color: colors.primary, marginBottom: 4 },
  meta: { fontSize: 9, color: colors.secondary },
  description: { fontSize: 10, marginTop: 6 },
  sectionTitle: { fontSize: 13, fontFamily: 'Helvetica-Bold', color: colors.primary, marginTop: 8, marginBottom: 8 },
  question: { marginBottom: 12 },
  questionLabel: { fontSize: 10, fontFamily: 'Helvetica-Bold', color: colors.primary, marginBottom: 3 },
  small: { fontSize: 8.5, color: colors.secondary, marginBottom: 3 },
  countRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 2 },
  countOption: { width: '45%', fontSize: 9, paddingRight: 6 },
  countBarTrack: { width: '40%', height: 7, backgroundColor: '#f1f5f9' },
  countBar: { height: 7, backgroundColor: colors.accent },
  countValue: { width: '15%', fontSize: 9, textAlign: 'right' },
  response: { marginBottom: 10, paddingBottom: 8, borderBottom: `1 solid ${colors.border}` },
  responseHeading: { fontSize: 10, fontFamily: 'Helvetica-Bold', color: colors.primary, marginBottom: 4 },
  answerLabel: { fontSize: 8.5, color: colors.secondary },
  answerValue: { fontSize: 10, marginBottom: 4 },
  footer: { position: 'absolute', bottom: 22, left: 44, right: 44, flexDirection: 'row', justifyContent: 'space-between', fontSize: 8, color: colors.secondary },
})

function pct(count: number, total: number) {
  return total > 0 ? Math.round((count / total) * 100) : 0
}

function Summary({ q }: { q: QuestionSummary }) {
  const counted = q.counts && q.counts.length > 0
  const total = q.answered
  return (
    <View style={styles.question} wrap={false}>
      <Text style={styles.questionLabel}>{q.label}</Text>
      <Text style={styles.small}>
        {q.answered} {q.answered === 1 ? 'answer' : 'answers'}
        {q.average !== undefined ? `  ·  average ${q.average}  ·  range ${q.min} to ${q.max}` : ''}
        {!counted && q.texts ? '  ·  written answers, listed in full below' : ''}
      </Text>
      {counted && q.counts!.map(c => (
        <View key={c.option} style={styles.countRow}>
          <Text style={styles.countOption}>{c.option}</Text>
          <View style={styles.countBarTrack}>
            <View style={[styles.countBar, { width: `${pct(c.count, total)}%` }]} />
          </View>
          <Text style={styles.countValue}>{c.count} ({pct(c.count, total)}%)</Text>
        </View>
      ))}
    </View>
  )
}

export function SurveyResultsPDF({ data }: { data: SurveyPdfData }) {
  const made = data.generatedAt.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'America/New_York' })
  return (
    <Document title={`${data.title} - results`} author="Projxodus" creator="Projxodus">
      <Page size="LETTER" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.initiative}>{data.initiative}</Text>
          <Text style={styles.title}>{data.title}</Text>
          <Text style={styles.meta}>
            {data.responseCount} {data.responseCount === 1 ? 'response' : 'responses'}  ·  {data.source}  ·  downloaded {made}
          </Text>
          {data.description ? <Text style={styles.description}>{data.description}</Text> : null}
        </View>

        <Text style={styles.sectionTitle}>Summary</Text>
        {data.summaries.length === 0 ? <Text>No results yet.</Text> : data.summaries.map(q => <Summary key={q.id} q={q} />)}

        {data.responses.length > 0 && (
          <View break>
            <Text style={styles.sectionTitle}>All responses</Text>
            {data.responses.map((r, i) => (
              <View key={i} style={styles.response} wrap={r.answers.length > 12}>
                <Text style={styles.responseHeading}>{r.heading}</Text>
                {r.answers.map((a, j) => (
                  <View key={j}>
                    <Text style={styles.answerLabel}>{a.label}</Text>
                    <Text style={styles.answerValue}>{a.value || '(no answer)'}</Text>
                  </View>
                ))}
              </View>
            ))}
          </View>
        )}

        <View style={styles.footer} fixed>
          <Text>{data.title}</Text>
          <Text render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`} />
        </View>
      </Page>
    </Document>
  )
}
