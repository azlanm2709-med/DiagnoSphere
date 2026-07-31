import { useReports } from '../contexts/ReportsContext.jsx'

const Insights = ({ t }) => {
  const { reports } = useReports()

  return (
    <main className="page-content">
      <section className="section">
        <div className="section-heading">
          <span className="eyebrow"><span aria-hidden="true">✨</span> {t.insightsTitle}</span>
          <h2>{t.insightsTitle}</h2>
          <p>{t.insightsText}</p>
        </div>

        {reports.length === 0 ? (
          <div className="glass-card analysis-card">
            <p>No insights available yet. Upload your first report to begin.</p>
          </div>
        ) : (
          <div className="insight-grid">
            {reports.flatMap((report) => report.insights).map((item) => (
              <div key={item} className="glass-card insight-card">
                <p>{item}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default Insights
