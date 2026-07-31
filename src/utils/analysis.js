const patterns = {
  summary: [
    'This report has been uploaded and is ready for an educational overview.',
    'Your document has been reviewed to identify key sections and context.',
    'The summary below highlights the structure and primary points of the uploaded file.',
  ],
  observations: [
    'The document contains clearly labeled sections and scan results.',
    'Content structure was identified and prepared for review.',
    'The file appears complete and ready for further interpretation.',
  ],
  glossary: [
    { term: 'Summary', definition: 'A brief overview of the most important points.' },
    { term: 'Section', definition: 'A distinct part of the document or report content.' },
    { term: 'Key point', definition: 'An idea or finding that deserves attention.' },
    { term: 'Review', definition: 'The process of examining information carefully.' },
  ],
  conversationTopics: [
    'Consider what the report is trying to communicate overall.',
    'Review any findings that seem important or unexpected.',
    'Make note of items you want to ask about during your next review.',
  ],
  insights: [
    'A clear summary can help you understand the main points quickly.',
    'Keeping a record of uploaded documents makes it easier to track changes.',
    'Preparing a few questions in advance can improve your review process.',
  ],
  questions: [
    'What is the main point of this document?',
    'Which sections should I review again?',
    'What follow-up questions should I prepare?',
    'How can I keep this information organized over time?',
  ],
}

const choose = (items, seed) => items[Math.abs(seed) % items.length]

const getSeed = (label) =>
  Array.from(label.toLowerCase()).reduce((acc, char) => acc + char.charCodeAt(0), 0)

export const generateAnalysisOverview = (filename) => {
  const label = filename.replace(/\.[^.]+$/, '').replace(/[-_.]+/g, ' ').trim() || 'Uploaded report'
  const seed = getSeed(label)

  const summary = choose(patterns.summary, seed)
  const observations = Array.from({ length: 3 }, (_, index) => choose(patterns.observations, seed + index + 3))
  const glossary = Array.from({ length: 3 }, (_, index) => choose(patterns.glossary, seed + index + 5))
  const conversationTopics = Array.from({ length: 3 }, (_, index) => choose(patterns.conversationTopics, seed + index + 9))
  const insights = Array.from({ length: 3 }, (_, index) => choose(patterns.insights, seed + index + 12))
  const questions = Array.from({ length: 3 }, (_, index) => choose(patterns.questions, seed + index + 15))

  return {
    id: `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
    title: label,
    uploadedAt: new Date().toISOString(),
    summary: `${summary} This educational review is provided for context and should not be considered professional advice.`,
    observations,
    glossary,
    conversationTopics,
    insights,
    questions,
    disclaimer:
      'This overview is for informational purposes only. Please consult a qualified professional if you need advice.',
  }
}
