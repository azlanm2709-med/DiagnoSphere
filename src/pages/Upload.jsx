import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useReports } from '../contexts/ReportsContext.jsx'
import { generateAnalysisOverview } from '../utils/analysis.js'
import Toast from '../components/Toast.jsx'

const Upload = ({ t }) => {
  const navigate = useNavigate()
  const { addReport } = useReports()
  const [isDragging, setIsDragging] = useState(false)
  const [uploadState, setUploadState] = useState('idle')
  const [progress, setProgress] = useState(0)
  const [selectedFile, setSelectedFile] = useState(null)
  const [toast, setToast] = useState(null)

  const progressLabel = useMemo(() => {
    if (uploadState === 'uploading') return `Uploading ${progress}%`
    if (uploadState === 'analyzing') return 'Analyzing report...'
    return 'Ready to upload'
  }, [progress, uploadState])

  const handleFileSelect = (file) => {
    if (!file) return
    setSelectedFile(file)
    setUploadState('uploading')
    setProgress(0)

    const uploadInterval = window.setInterval(() => {
      setProgress((current) => {
        const next = current + 14
        if (next >= 100) {
          window.clearInterval(uploadInterval)
          setProgress(100)
          setUploadState('analyzing')

          setTimeout(() => {
            const analysis = generateAnalysisOverview(file.name)
            addReport(analysis)
            setUploadState('complete')
            setToast({ type: 'success', message: 'Report uploaded and analyzed successfully.' })
            navigate('/analysis', { state: { reportId: analysis.id } })
          }, 1200)
          return 100
        }
        return next
      })
    }, 170)
  }

  return (
    <main className="page-content">
      <section className="section">
        <div className="section-heading">
          <span className="eyebrow"><span aria-hidden="true">⬆</span> {t.uploadTitle}</span>
          <h2>{t.uploadTitle}</h2>
          <p>{t.uploadText}</p>
        </div>

        <label
          className={`upload-panel glass-card ${isDragging ? 'dragging' : ''}`}
          onDragOver={(event) => {
            event.preventDefault()
            setIsDragging(true)
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(event) => {
            event.preventDefault()
            setIsDragging(false)
            handleFileSelect(event.dataTransfer.files[0])
          }}
        >
          <div className="upload-icon">⬆</div>
          <h3>{selectedFile ? selectedFile.name : t.uploadTitle}</h3>
          <p>{selectedFile ? progressLabel : t.uploadText}</p>
          <input type="file" accept=".pdf,.png,.jpg,.jpeg" onChange={(event) => handleFileSelect(event.target.files?.[0])} hidden />
          <span className="btn btn-primary">{t.browseFiles}</span>

          <div className="progress-card">
            <div className="progress-bar">
              <span style={{ width: `${progress}%` }} />
            </div>
            <p>{progressLabel}</p>
          </div>
        </label>
      </section>

      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
    </main>
  )
}

export default Upload
