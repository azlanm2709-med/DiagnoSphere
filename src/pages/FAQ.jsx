const FAQ = ({ t }) => (
  <main className="page-content">
    <section className="section">
      <div className="section-heading">
        <span className="eyebrow"><span aria-hidden="true">⚠️</span> {t.faqTitle}</span>
        <h2>{t.faqTitle}</h2>
        <p>Answers built for clarity, trust, and reassurance.</p>
      </div>

      <div className="faq-list">
        <div className="glass-card faq-item">
          <h3>Is DiagnoSphere a replacement for a doctor?</h3>
          <p>No. It is an educational support tool that helps explain reports in simple language while encouraging professional review.</p>
        </div>
        <div className="glass-card faq-item">
          <h3>What file types are supported?</h3>
          <p>You can upload PDFs, PNGs, JPGs, and JPEGs for an initial review of report structure and content.</p>
        </div>
        <div className="glass-card faq-item">
          <h3>How is my information protected?</h3>
          <p>Your uploaded material is handled with local storage and privacy-first design principles in this experience.</p>
        </div>
      </div>
    </section>
  </main>
)

export default FAQ
