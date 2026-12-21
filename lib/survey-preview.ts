// The look-through survey pages (/survey-preview) are for test links and local
// development only. They score in the browser and save nothing. Never on the live site.
export function surveyPreviewOpen() {
  return process.env.VERCEL_ENV !== 'production'
}
