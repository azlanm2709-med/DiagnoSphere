import { useMemo } from 'react'
import { useReports } from '../contexts/ReportsContext.jsx'

const Dashboard = ({ t }) => {
  const { reports } = useReports()
  const reportCount = reports.length

  const timelineItems = useMemo(
    () => reports.slice(0, 4).map((report) => ({ id: report.id, label: report.title, date: new Date(report.uploadedAt).toLocaleDateString() })),
    [reports],
  )

  return (
    <main className="page-content">
      <section className="section">
        <div className="section-heading">
          <span className="eyebrow"><span aria-hidden="true">📈</span> Dashboard</span>
          <h2>Health overview</h2>
          <p>Track your uploaded reports, summaries, and health insights in one place.</p>
        </div>

        {reportCount === 0 ? (
          <div className="glass-card analysis-card">
            <h3>No reports yet</h3>
            <p>Upload your first report to populate the dashboard and start tracking trends.</p>
          </div>
        ) : (
          <div className="dashboard-grid">
            <div className="glass-card metric-card primary">
              <p>Reports uploaded</p>
              <h3>{reportCount}</h3>
            </div>
            <div className="glass-card metric-card">
              <p>Recent report</p>
              <h3>{reports[0].title}</h3>
            </div>
            <div className="glass-card metric-card">
              <p>Latest summary</p>
              <h3>{reports[0].summary.slice(0, 40)}...</h3>
            </div>
            <div className="glass-card metric-card highlight">
              <p>Timeline</p>
              <h3>{timelineItems.length} entries</h3>
            </div>
            <div className="glass-card analysis-card timeline-panel">
              <h3>Recent activity</h3>
              <ul>
                {timelineItems.map((item) => (
                  <li key={item.id}>
                    <strong>{item.label}</strong>
                    <span>{item.date}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>
    </main>
  )
}

export default Dashboard
