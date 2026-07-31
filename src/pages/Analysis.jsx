import { useMemo, useState, useRef, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useReports } from '../contexts/ReportsContext.jsx'
import { useAuth } from '../contexts/AuthContext.jsx'
import { generateReply } from '../utils/chatbot.js'
import { generateAnalysisOverview } from '../utils/analysis.js'

const SESSION_KEY = 'diagnoSphereChatSession'

const Analysis = ({ t }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const { reports, addReport } = useReports()
  const { user } = useAuth()
  const reportId = location.state?.reportId

  const routeReport = useMemo(
    () => reports.find((entry) => entry.id === reportId) || reports[0] || null,
    [reports, reportId],
  )

  const [attachedReports, setAttachedReports] = useState(routeReport ? [routeReport] : [])
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isThinking, setIsThinking] = useState(false)
  const listRef = useRef(null)
  const fileRef = useRef(null)

  // load session conversation from a single session key
  useEffect(() => {
    const data = sessionStorage.getItem(SESSION_KEY)
    if (data) {
      try {
        const saved = JSON.parse(data)
        setMessages(saved.messages || [])
        setAttachedReports(saved.attachedReports || [])
        return
      } catch {
        sessionStorage.removeItem(SESSION_KEY)
      }
    }
    setMessages([])
    setAttachedReports(routeReport ? [routeReport] : [])
  }, [])

  // persist messages and attached reports in one object for the session
  useEffect(() => {
    const payload = {
      attachedReports,
      messages,
    }
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(payload))
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight
    }
  }, [messages, attachedReports])

  const appendMessage = (msg) => setMessages((m) => [...m, msg])

  const handleSend = async () => {
    const text = input.trim()
    if (!text) return
    const userMsg = { id: Date.now() + '-u', role: 'user', text }
    appendMessage(userMsg)
    setInput('')

    setIsThinking(true)
    // assistant placeholder while thinking
    const assistantPlaceholder = { id: Date.now() + '-a', role: 'assistant', text: '...' }
    appendMessage(assistantPlaceholder)

    try {
      const conv = [...messages, userMsg]
      const reply = await generateReply(conv, attachedReports, user?.preferredLanguage || 'en')
      // replace placeholder with actual reply
      setMessages((prev) => prev.map((m) => (m.id === assistantPlaceholder.id ? { ...m, text: reply } : m)))
    } catch (err) {
      setMessages((prev) => prev.map((m) => (m.id === assistantPlaceholder.id ? { ...m, text: 'Sorry, I had trouble generating a response.' } : m)))
    } finally {
      setIsThinking(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      if (!isThinking) handleSend()
    }
  }

  const handleAttachClick = () => {
    if (fileRef.current) fileRef.current.click()
  }

  const handleFile = async (file) => {
    if (!file) return
    // accept PDF, PNG, JPG, JPEG
    const allowed = ['application/pdf', 'image/png', 'image/jpeg']
    if (!allowed.includes(file.type)) {
      appendMessage({ id: Date.now() + '-aerr', role: 'assistant', text: 'Unsupported file type. Please upload PDF, PNG, or JPG.' })
      return
    }

    const newAnalysis = generateAnalysisOverview(file.name)
    try {
      addReport(newAnalysis)
    } catch {
      // ignore
    }

    setAttachedReports((prev) => {
      const existing = prev.find((item) => item.id === newAnalysis.id)
      if (existing) return prev
      return [...prev, newAnalysis]
    })
    appendMessage({ id: Date.now() + '-sys', role: 'assistant', text: `📄 Report attached: ${file.name}` })
  }

  const onFileChange = (e) => {
    const file = e.target.files && e.target.files[0]
    if (file) handleFile(file)
    // reset input so same file can be reselected later
    e.target.value = ''
  }

  const showReportCards = Boolean(routeReport)
  const promptText = !showReportCards
    ? 'No report is attached yet. Ask general medical questions, or attach one to make the chat report-aware.'
    : null

  return (
    <main className="page-content">
      <section className="section">
        <div className="section-heading">
          <span className="eyebrow"><span aria-hidden="true">🧠</span> {t.analysisTitle}</span>
          <h2>{routeReport ? routeReport.title : 'Medical education assistant'}</h2>
          <p>{t.analysisSubtitle}</p>
        </div>

        {showReportCards ? (
          <div className="analysis-grid">
            <div className="glass-card analysis-card accent-card">
              <div className="card-head">
                <h3>{t.healthSummary}</h3>
                <span className="pill">{t.disclaimer}</span>
              </div>
              <p>{routeReport.summary}</p>
              <p className="disclaimer-text">{routeReport.disclaimer}</p>
            </div>

            <div className="glass-card analysis-card">
              <h3>{t.importantValues}</h3>
              <ul className="bullet-list">
                {routeReport.observations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="glass-card analysis-card">
              <h3>{t.abnormalValues}</h3>
              <div className="timeline-card">
                <p>Possible topics to review:</p>
                <ul>
                  {routeReport.conversationTopics.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <div className="glass-card analysis-card" style={{ marginBottom: 24 }}>
            <p>{promptText}</p>
          </div>
        )}

        <div className="section-heading">
          <h2>Chat about this report</h2>
        </div>

        <div className="glass-card analysis-card chat-panel">
          {/* Hidden file input for attachment */}
          <input ref={fileRef} type="file" accept=".pdf,image/png,image/jpeg" style={{ display: 'none' }} onChange={onFileChange} />

          {/* Attached report indicator */}
          {attachedReports.length > 0 && (
            <div className="attached-report-list" style={{ marginBottom: 8, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {attachedReports.map((item) => (
                <div key={item.id} className="attached-report" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 10px', borderRadius: 999, background: 'rgba(0,0,0,0.05)' }}>
                  <span role="img" aria-label="doc">📄</span>
                  <span>{item.title}</span>
                  <button
                    type="button"
                    className="btn btn-secondary small"
                    onClick={() => setAttachedReports((prev) => prev.filter((reportItem) => reportItem.id !== item.id))}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
          <div className="chat-history" ref={listRef} style={{ maxHeight: 360, overflowY: 'auto', padding: 12 }}>
            {messages.map((m) => (
              <div key={m.id} className={`chat-message ${m.role === 'user' ? 'user' : 'assistant'}`} style={{ marginBottom: 10 }}>
                <div className="chat-bubble">
                  <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{m.text}</p>
                </div>
              </div>
            ))}
            {isThinking && (
              <div className="chat-message assistant" style={{ marginBottom: 10 }}>
                <div className="chat-bubble">
                  <p style={{ margin: 0 }}>AI is typing…</p>
                </div>
              </div>
            )}
          </div>

          <div className="chat-input-row" style={{ marginTop: 12 }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', width: '100%' }}>
              <button className="btn" type="button" onClick={handleAttachClick} aria-label="Attach report">+</button>
              <textarea
                className="chat-input"
                rows={3}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask a medical question or follow up on an attached report (Enter to send, Shift+Enter for newline)"
                style={{ width: '100%', resize: 'vertical' }}
              />
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              <button className="btn btn-primary" type="button" onClick={handleSend} disabled={isThinking || !input.trim()}>
                Send
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Analysis
