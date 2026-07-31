const Privacy = ({ t }) => (
  <main className="page-content">
    <section className="section">
      <div className="section-heading">
        <span className="eyebrow"><span aria-hidden="true">🛡️</span> {t.privacyTitle}</span>
        <h2>{t.privacyTitle}</h2>
        <p>{t.privacyText}</p>
      </div>

      <div className="privacy-grid">
        <div className="glass-card privacy-card">
          <h3>Local first data</h3>
          <p>Uploaded reports and user data are stored locally in this browser experience by default.</p>
        </div>
        <div className="glass-card privacy-card">
          <h3>Optional authentication</h3>
          <p>User sessions are preserved locally so you remain logged in after a refresh.</p>
        </div>
        <div className="glass-card privacy-card">
          <h3>Future-ready</h3>
          <p>The authentication flow is designed so Firebase or Supabase can replace localStorage later.</p>
        </div>
      </div>
    </section>
  </main>
)

export default Privacy
