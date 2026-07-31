import { Link } from 'react-router-dom'

const Home = ({ t }) => {
  return (
    <main className="page-content">
      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow">{t.heroEyebrow}</span>
          <h1>{t.heroTitle}</h1>
          <p>{t.heroText}</p>
          <div className="hero-actions">
            <Link to="/upload" className="btn btn-primary">
              {t.heroPrimary}
            </Link>
            <Link to="/insights" className="btn btn-secondary">
              {t.heroSecondary}
            </Link>
          </div>
          <div className="pill-row">
            <span>{t.badge1}</span>
            <span>{t.badge2}</span>
            <span>{t.badge3}</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-card glass-card">
            <div className="visual-badge">Secure review</div>
            <svg viewBox="0 0 320 240" className="hero-illustration" aria-hidden="true">
              <rect x="46" y="40" width="228" height="160" rx="28" fill="rgba(255,255,255,0.82)" />
              <rect x="72" y="70" width="104" height="88" rx="18" fill="#7c8cff" opacity="0.95" />
              <rect x="188" y="86" width="64" height="52" rx="16" fill="#2dd4bf" opacity="0.95" />
              <path d="M92 176c18-24 44-38 76-38s58 14 88 38" stroke="#1f2a44" strokeWidth="10" strokeLinecap="round" />
              <circle cx="132" cy="116" r="14" fill="#fff" />
              <circle cx="240" cy="112" r="11" fill="#fff" />
            </svg>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <span className="eyebrow">How DiagnoSphere works</span>
          <h2>Fast, private report review</h2>
          <p>Upload your report securely, track your history, and explore educational summaries designed to support your doctor conversations.</p>
        </div>
        <div className="insight-grid">
          <div className="glass-card insight-card">
            <h3>Private upload</h3>
            <p>Your files are kept locally and reviewed only in this browser experience.</p>
          </div>
          <div className="glass-card insight-card">
            <h3>Educational analysis</h3>
            <p>See report findings explained clearly without medical diagnosis or treatment advice.</p>
          </div>
          <div className="glass-card insight-card">
            <h3>Review history</h3>
            <p>Track how uploaded reports change over time and keep questions ready for your care provider.</p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
