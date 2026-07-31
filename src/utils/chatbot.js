// Lightweight rule-based chatbot helper for educational, report-aware replies
export async function generateReply(conversation = [], attachedReports = [], language = 'en') {
  const normalize = (s) => (s || '').toString().toLowerCase()
  const latestUser = [...conversation].reverse().find((m) => m.role === 'user')
  const userText = normalize(latestUser?.text || '')

  const knowledge = {
    cholesterol: 'Cholesterol is a waxy substance found in your blood that is used to build cells and make hormones. High cholesterol is linked to increased cardiovascular risk, but I cannot diagnose or advise treatment.',
    diabetes: 'Diabetes is a condition that affects how the body uses blood sugar. There are educational ways to understand blood glucose levels, but any diagnosis or treatment decisions should come from a qualified provider.',
    hba1c: 'HbA1c is a lab test that shows average blood sugar levels over the past two to three months. It is used as an educational indicator of long-term glucose control, not a diagnosis on its own.',
    creatinine: 'Creatinine is a waste product from muscle activity that is filtered by the kidneys. Its level can help people understand kidney function, but it is not a substitute for medical evaluation.',
    hypertension: 'Hypertension means high blood pressure. It is a common educational concept used to discuss cardiovascular health, but only a healthcare professional can diagnose or manage it.',
    cbc: 'A CBC, or complete blood count, is a common blood test that measures components like red blood cells, white blood cells, and platelets for educational insight into overall blood health.',
    triglycerides: 'Triglycerides are a type of fat in the blood. They are part of educational conversations about heart health, but I do not provide medical advice or treatment recommendations.',
    'vitamin d': 'Vitamin D helps the body absorb calcium and support bone health. Low levels are an educational concern, and a healthcare provider can offer the best guidance on testing and supplementation.',
  }

  const containsAny = (text, list) => list.some((w) => text.includes(w))

  const safetyNote = (() => {
    if (language === 'ar') return '\n\nمعلومات تعليمية فقط — تحدث إلى أخصائي صحي مرخّص.'
    if (language === 'hi') return '\n\nशैक्षिक जानकारी केवल — कृपया किसी योग्य स्वास्थ्य पेशेवर से परामर्श करें.'
    if (language === 'ur') return '\n\nصرف تعلیمی معلومات — براہِ کرم ایک اہل صحت کے پیشہ ور سے مشورہ کریں.'
    return '\n\nThis is educational information only. Consult a qualified healthcare professional for medical decisions.'
  })()

  const reportTerms = new Set()
  attachedReports.forEach((report) => {
    ;(report.glossary || []).forEach((g) => reportTerms.add(normalize(g.term)))
    ;(report.observations || []).forEach((o) => (o || '').split(/\W+/).forEach((w) => reportTerms.add(normalize(w))))
  })

  const reportContext = attachedReports.length
    ? attachedReports.map((report) => `Report: ${report.title}. Summary: ${report.summary || 'No summary available.'}`).join(' \n')
    : ''

  const educationalMatch = Object.keys(knowledge).find((key) => containsAny(userText, [key, key.replace(' ', '')]))
  const summaryPrompt = containsAny(userText, ['summarise my report', 'summarize my report', 'explain my report', 'overview of my report', "what's in my report", 'what is in my report'])

  if (summaryPrompt && attachedReports.length) {
    const report = attachedReports[0]
    const findings = (report.observations || []).slice(0, 3).join(' ')
    const normalNotes = (report.observations || []).filter((item) => !/abnormal|high|low|elevated|decreased|critical/i.test(item)).slice(0, 2).join(' ')
    const simpleTerms = (report.glossary || []).slice(0, 2).map((item) => `${item.term}: ${item.definition}`).join(' ')

    return `Report type: ${report.title}. Key findings: ${findings || 'No specific findings were listed.'} ${normalNotes ? `Normal points worth noting: ${normalNotes}.` : ''} ${simpleTerms ? `Simple explanations: ${simpleTerms}.` : ''} This is educational information only and not a diagnosis.${safetyNote}`
  }

  if (educationalMatch && !attachedReports.length) {
    return `${knowledge[educationalMatch]}${safetyNote}`
  }

  if (attachedReports.length) {
    const exactTerm = [...reportTerms].find((term) => term && containsAny(userText, [term]))
    if (exactTerm) {
      const report = attachedReports.find((r) => (r.glossary || []).some((g) => normalize(g.term) === exactTerm))
      const found = report && (report.glossary || []).find((g) => normalize(g.term) === exactTerm)
      if (found) {
        return `${found.term}: ${found.definition}. I am using the attached report for context, but I cannot invent values or provide a diagnosis. ${safetyNote}`
      }
    }

    const valueKeywords = ['high', 'low', 'elevated', 'decreased', 'normal', 'range', 'value']
    if (containsAny(userText, valueKeywords)) {
      const numeric = attachedReports.flatMap((r) => r.observations || []).find((o) => /\d/.test(o))
      if (numeric) {
        return `Based on the attached report context, I see this line: "${numeric}". I am providing educational interpretation only and will not diagnose. ${safetyNote}`
      }
      return `I do not see a specific numeric lab value in the attached report that answers this question. If you can quote the exact line or attach a report with the measurement, I can help explain it educationally. ${safetyNote}`
    }

    if (educationalMatch) {
      return `${knowledge[educationalMatch]} ${reportContext} ${safetyNote}`
    }

    return `I am referencing the attached report as context. Please ask about a specific finding, term, or value from the report, and I will respond with educational information only.${safetyNote}`
  }

  if (educationalMatch) {
    return `${knowledge[educationalMatch]}${safetyNote}`
  }

  if (containsAny(userText, ['what', 'how', 'why', 'explain', 'describe'])) {
    return `I can help explain medical and health topics in educational terms. For example, ask about cholesterol, diabetes, lab tests like HbA1c, or common blood markers. ${safetyNote}`
  }

  return `I can provide general medical education and explain concepts, but I cannot diagnose or recommend treatment. If you want to discuss a specific lab result or report finding, attach a report and ask about it directly. ${safetyNote}`
}

export function buildChatPayload(conversation = [], attachedReports = []) {
  return {
    messages: conversation.map((msg) => ({ role: msg.role, content: msg.text })),
    reports: attachedReports.map((report) => ({ id: report.id, title: report.title, summary: report.summary })),
  }
}

export default { generateReply, buildChatPayload }
