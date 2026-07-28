import { useEffect, useState } from 'react'
import './App.css'

const InlineIcon = ({ children }) => <span className="inline-icon">{children}</span>

const languageContent = {
  en: {
    brand: 'DiagnoSphere',
    nav: [
      { id: 'overview', label: 'Overview' },
      { id: 'upload', label: 'Upload' },
      { id: 'analysis', label: 'Analysis' },
      { id: 'dashboard', label: 'Dashboard' },
      { id: 'insights', label: 'Insights' },
      { id: 'privacy', label: 'Privacy' },
      { id: 'profile', label: 'Profile' },
    ],
    heroEyebrow: 'AI-powered medical report clarity',
    heroTitle: 'Understand your health reports with calm, clear guidance.',
    heroText:
      'Upload scans, labs, or medical documents and receive an easy-to-understand overview built for reassurance, education, and next-step planning.',
    heroPrimary: 'Upload a report',
    heroSecondary: 'Explore insights',
    installApp: 'Install app',
    badge1: 'HIPAA-ready privacy',
    badge2: 'Instant overview',
    badge3: 'Trusted guidance',
    uploadTitle: 'Securely upload your medical reports',
    uploadText:
      'Drag and drop PDFs, PNGs, or JPGs. Files stay private and are reviewed for structure and context only.',
    browseFiles: 'Browse files',
    uploadReady: 'Upload completed',
    recentUploads: 'Recent uploads',
    analysisTitle: 'AI report analysis',
    analysisSubtitle: 'Informational review only — not a diagnosis.',
    disclaimer: 'Medical disclaimer',
    disclaimerText:
      'All AI-generated content is informational and should be discussed with a licensed healthcare professional.',
    healthSummary: 'Report overview',
    importantValues: 'Report details',
    abnormalValues: 'Important notes',
    glossaryTitle: 'Medical glossary',
    glossaryText: 'Complex terms explained in simple language.',
    timelineTitle: 'Health timeline',
    timelineText: 'Your timeline will stay empty until a report is uploaded.',
    insightsTitle: 'AI insights',
    insightsText: 'Educational suggestions will appear here after your first report upload.',
    privacyTitle: 'Privacy & security',
    privacyText: 'Your medical information deserves careful protection.',
    faqTitle: 'Frequently asked questions',
    profileTitle: 'Profile',
    profileText: 'Your preferred language is applied to explanations and guidance across the experience.',
    footerText: 'Designed for calm understanding and trusted next steps.',
  },
  ar: {
    brand: 'ديجنو سفير',
    nav: [
      { id: 'overview', label: 'نظرة عامة' },
      { id: 'upload', label: 'الرفع' },
      { id: 'analysis', label: 'التحليل' },
      { id: 'dashboard', label: 'لوحة التحكم' },
      { id: 'insights', label: 'الرؤى' },
      { id: 'privacy', label: 'الخصوصية' },
      { id: 'profile', label: 'الملف الشخصي' },
    ],
    heroEyebrow: 'وضوح التقارير الطبية بالذكاء الاصطناعي',
    heroTitle: 'افهم تقاريرك الصحية مع توجيه هادئ ومباشر.',
    heroText:
      'ارفع الصور أو الملفات الطبية واحصل على ملخص مبسط مصمم لطمأنة المستخدم وتوضيح الخطوات التالية.',
    heroPrimary: 'ارفع التقرير',
    heroSecondary: 'استعرض الرؤى',
    installApp: 'تثبيت التطبيق',
    badge1: 'خصوصية جاهزة للالتزام',
    badge2: 'ملخص فوري',
    badge3: 'إرشاد موثوق',
    uploadTitle: 'ارفع تقاريرك الطبية بأمان',
    uploadText: 'اسحب وأفلت ملفات PDF أو PNG أو JPG. تبقى الملفات خاصة وتُستخدم فقط لفهم المحتوى.',
    browseFiles: 'اختر ملفًا',
    uploadReady: 'تم الرفع',
    recentUploads: 'الرفع الأخير',
    analysisTitle: 'تحليل التقرير بالذكاء الاصطناعي',
    analysisSubtitle: 'مراجعة معلوماتية فقط — وليس تشخيصًا.',
    disclaimer: 'إخلاء مسؤولية طبية',
    disclaimerText: 'جميع النتائج التي يولدها الذكاء الاصطناعي معلوماتية ويجب مناقشتها مع أخصائي صحي مرخص.',
    healthSummary: 'نظرة عامة على التقرير',
    importantValues: 'تفاصيل التقرير',
    abnormalValues: 'ملاحظات مهمة',
    glossaryTitle: 'المعجم الطبي',
    glossaryText: 'شرح للمصطلحات المعقدة بلغة مبسطة.',
    timelineTitle: 'الخط الزمني للصحة',
    timelineText: 'سيبقى الخط الزمني فارغًا حتى يتم رفع تقرير.',
    insightsTitle: 'رؤى الذكاء الاصطناعي',
    insightsText: 'ستظهر الاقتراحات التعليمية هنا بعد أول تقرير يتم رفعه.',
    privacyTitle: 'الخصوصية والأمان',
    privacyText: 'معلوماتك الطبية تستحق حماية دقيقة.',
    faqTitle: 'الأسئلة الشائعة',
    profileTitle: 'الملف الشخصي',
    profileText: 'سيتم تطبيق اللغة المفضلة على جميع التفسيرات والإرشادات.',
    footerText: 'مصمم لفهم هادئ وخطوات موثوقة.',
  },
  ur: {
    brand: 'ڈائیگنو سفیئر',
    nav: [
      { id: 'overview', label: 'عمومی جائزہ' },
      { id: 'upload', label: 'اپ لوڈ' },
      { id: 'analysis', label: 'تجزیہ' },
      { id: 'dashboard', label: 'ڈیش بورڈ' },
      { id: 'insights', label: 'بصیرت' },
      { id: 'privacy', label: 'رازداری' },
      { id: 'profile', label: 'پروفائل' },
    ],
    heroEyebrow: 'مصنوعی ذہانت سے طبی رپورٹس کی وضاحت',
    heroTitle: 'آرام سے واضح رہنمائی کے ساتھ اپنی صحت کی رپورٹس سمجھیں.',
    heroText:
      'اپنی اسکینز، لیبارٹری رپورٹس یا دستاویزات اپ لوڈ کریں اور ایک آسان خلاصہ حاصل کریں جو سکون اور اگلے قدموں کی مدد کرے۔',
    heroPrimary: 'رپورٹ اپ لوڈ کریں',
    heroSecondary: 'بصیرت دیکھیں',
    installApp: 'ایپ انسٹال کریں',
    badge1: 'رازداری کے لیے محفوظ',
    badge2: 'فوری خلاصہ',
    badge3: 'اعتماد کی رہنمائی',
    uploadTitle: 'اپنی طبی رپورٹس محفوظ طریقے سے اپ لوڈ کریں',
    uploadText: 'PDF، PNG یا JPG ڈرا اینڈ ڈراپ کریں۔ فائلیں نجی رہیں گی اور صرف سمجھنے کے لیے استعمال ہوں گی۔',
    browseFiles: 'فائل منتخب کریں',
    uploadReady: 'اپ لوڈ مکمل',
    recentUploads: 'حالیہ اپ لوڈز',
    analysisTitle: 'مصنوعی ذہانت سے رپورٹ تجزیہ',
    analysisSubtitle: 'صرف معلوماتی جائزہ — تشخیص نہیں۔',
    disclaimer: 'میڈیکل ڈسکلیمر',
    disclaimerText: 'مصنوعی ذہانت سے بنے تمام نتائج اطلاعاتی ہیں اور انہیں لائسنس یافتہ صحت کی پریکٹیشنر سے مشاورت کرنی چاہیے۔',
    healthSummary: 'رپورٹ کا جائزہ',
    importantValues: 'رپورٹ کی تفصیلات',
    abnormalValues: 'اہم نوٹ',
    glossaryTitle: 'طبی لغت',
    glossaryText: 'مشکل اصطلاحات کو سادہ زبان میں واضح کیا گیا ہے۔',
    timelineTitle: 'صحت کا ٹائم لائن',
    timelineText: 'ٹائم لائن اپ لوڈ شدہ رپورٹ کے بعد ہی ظاہر ہوگی۔',
    insightsTitle: 'مصنوعی ذہانت کی بصیرت',
    insightsText: 'تعلیمی تجاویز پہلی اپ لوڈ کے بعد یہاں ظاہر ہوں گی۔',
    privacyTitle: 'رازداری اور حفاظت',
    privacyText: 'آپ کی طبی معلومات کو احتیاط سے محفوظ رکھا جانا چاہیے۔',
    faqTitle: 'اکثر پوچھے جانے والے سوالات',
    profileTitle: 'پروفائل',
    profileText: 'آپ کی پسندیدہ زبان تمام وضاحتوں اور رہنمائی پر لاگو کی جائے گی۔',
    footerText: 'آرام سے سمجھ اور قابل اعتماد اگلے اقدامات کے لیے ڈیزائن کیا گیا۔',
  },
}

function App() {
  const [language, setLanguage] = useState('en')
  const [openFaq, setOpenFaq] = useState(-1)
  const [isDragging, setIsDragging] = useState(false)
  const [uploadState, setUploadState] = useState('idle')
  const [progress, setProgress] = useState(0)
  const [uploadedFile, setUploadedFile] = useState(null)
  const [installReady, setInstallReady] = useState(false)
  const [deferredPrompt, setDeferredPrompt] = useState(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 })
  const [isTouchDevice, setIsTouchDevice] = useState(false)
  const [recentUploads, setRecentUploads] = useState([])

  const t = languageContent[language]

  useEffect(() => {
    const handleBeforeInstallPrompt = (event) => {
      event.preventDefault()
      setDeferredPrompt(event)
      setInstallReady(true)
    }

    const handlePointerMove = (event) => {
      setCursorPosition({ x: event.clientX, y: event.clientY })
    }

    const touchCapable = window.matchMedia('(pointer: coarse)').matches
    setIsTouchDevice(touchCapable)

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    if (!touchCapable) {
      window.addEventListener('pointermove', handlePointerMove)
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
      window.removeEventListener('pointermove', handlePointerMove)
    }
  }, [])

  const handleInstall = async () => {
    if (!deferredPrompt) return
    deferredPrompt.prompt()
    await deferredPrompt.userChoice
    setDeferredPrompt(null)
    setInstallReady(false)
  }

  const handleFileSelect = (file) => {
    if (!file) return

    setUploadedFile(file)
    setUploadState('uploading')
    setProgress(0)

    const interval = window.setInterval(() => {
      setProgress((current) => {
        const next = current + 12
        if (next >= 100) {
          window.clearInterval(interval)
          setUploadState('complete')
          return 100
        }
        return next
      })
    }, 180)

    setRecentUploads((prev) => [{ name: file.name, time: 'Just now' }, ...prev].slice(0, 4))
  }

  const handleDrop = (event) => {
    event.preventDefault()
    setIsDragging(false)
    handleFileSelect(event.dataTransfer.files[0])
  }

  return (
    <div className="app-shell">
      {!isTouchDevice && <div className="cursor-follower" style={{ transform: `translate(${cursorPosition.x}px, ${cursorPosition.y}px)` }} />}

      <header className="topbar">
        <a href="#overview" className="brand" onClick={() => setIsMenuOpen(false)}>
          <span className="brand-mark"><InlineIcon>♡</InlineIcon></span>
          <span>{t.brand}</span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-label="Toggle navigation"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`topnav ${isMenuOpen ? 'open' : ''}`}>
          {t.nav.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setIsMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="topbar-actions">
          {installReady && (
            <button type="button" className="btn btn-secondary small" onClick={handleInstall}>
              {t.installApp}
            </button>
          )}
          <select className="language-select" value={language} onChange={(event) => setLanguage(event.target.value)}>
            <option value="en">English</option>
            <option value="ar">العربية</option>
            <option value="ur">اردو</option>
          </select>
        </div>
      </header>

      <main>
        <section id="overview" className="hero-section">
          <div className="hero-copy">
            <span className="eyebrow">{t.heroEyebrow}</span>
            <h1>{t.heroTitle}</h1>
            <p>{t.heroText}</p>
            <div className="hero-actions">
              <a href="#upload" className="btn btn-primary">
                {t.heroPrimary}
              </a>
              <a href="#insights" className="btn btn-secondary">
                {t.heroSecondary}
              </a>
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

        <section id="upload" className="section">
          <div className="section-heading">
            <span className="eyebrow"><InlineIcon>⬆</InlineIcon> {t.uploadTitle}</span>
            <h2>{t.uploadTitle}</h2>
            <p>{t.uploadText}</p>
          </div>

          <div className="upload-grid">
            <label
              className={`upload-panel glass-card ${isDragging ? 'dragging' : ''}`}
              onDragOver={(event) => {
                event.preventDefault()
                setIsDragging(true)
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
            >
              <div className="upload-icon"><InlineIcon>⬆</InlineIcon></div>
              <h3>{uploadedFile ? t.uploadReady : t.uploadTitle}</h3>
              <p>{uploadedFile ? uploadedFile.name : t.uploadText}</p>
              <input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg"
                onChange={(event) => handleFileSelect(event.target.files?.[0])}
                hidden
              />
              <span className="btn btn-primary">{t.browseFiles}</span>

              {uploadState === 'uploading' && (
                <div className="progress-card">
                  <div className="progress-bar">
                    <span style={{ width: `${progress}%` }} />
                  </div>
                  <p>{`Processing ${progress}%`}</p>
                </div>
              )}

              {uploadState === 'complete' && <div className="success-pill">{t.uploadReady}</div>}
            </label>

            <div className="card-stack">
              <div className="info-card glass-card">
                <h3>{t.recentUploads}</h3>
                {recentUploads.length > 0 ? (
                  <ul className="upload-list">
                    {recentUploads.map((item) => (
                      <li key={item.name}>
                        <span>{item.name}</span>
                        <small>{item.time}</small>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>No uploaded reports yet. Your first upload will appear here.</p>
                )}
              </div>
            </div>
          </div>
        </section>

        {uploadedFile && (
          <section id="analysis" className="section">
            <div className="section-heading">
              <span className="eyebrow"><InlineIcon>🧠</InlineIcon> {t.analysisTitle}</span>
              <h2>{t.analysisTitle}</h2>
              <p>{t.analysisSubtitle}</p>
            </div>

            <div className="analysis-grid">
              <div className="glass-card analysis-card accent-card">
                <div className="card-head">
                  <h3>{t.healthSummary}</h3>
                  <span className="pill">{t.disclaimer}</span>
                </div>
                <p>Your secure analysis will appear here once your report is processed by a connected health service.</p>
                <p className="disclaimer-text">{t.disclaimerText}</p>
              </div>

              <div className="glass-card analysis-card">
                <h3>{t.importantValues}</h3>
                <p>No report values are available yet.</p>
              </div>

              <div className="glass-card analysis-card">
                <h3>{t.abnormalValues}</h3>
                <p>No notes are available yet. This section will populate after a real report is reviewed.</p>
              </div>
            </div>
          </section>
        )}

        <section id="dashboard" className="section">
          <div className="section-heading">
            <span className="eyebrow"><InlineIcon>📈</InlineIcon> Dashboard</span>
            <h2>Secure overview</h2>
            <p>Your dashboard will remain empty until a real report is uploaded.</p>
          </div>

          <div className="glass-card analysis-card">
            <p>No dashboard data is available yet.</p>
            <p className="disclaimer-text">Only real uploaded reports will populate this experience.</p>
          </div>
        </section>

        <section id="glossary" className="section">
          <div className="section-heading">
            <span className="eyebrow"><InlineIcon>🩺</InlineIcon> {t.glossaryTitle}</span>
            <h2>{t.glossaryTitle}</h2>
            <p>{t.glossaryText}</p>
          </div>

          <div className="glass-card analysis-card">
            <p>The glossary will appear here once a report is available.</p>
          </div>
        </section>

        <section id="timeline" className="section">
          <div className="section-heading">
            <span className="eyebrow"><InlineIcon>✨</InlineIcon> {t.timelineTitle}</span>
            <h2>{t.timelineTitle}</h2>
            <p>{t.timelineText}</p>
          </div>

          <div className="glass-card analysis-card">
            <p>No report history is available yet.</p>
          </div>
        </section>

        <section id="insights" className="section">
          <div className="section-heading">
            <span className="eyebrow"><InlineIcon>✨</InlineIcon> {t.insightsTitle}</span>
            <h2>{t.insightsTitle}</h2>
            <p>{t.insightsText}</p>
          </div>

          <div className="glass-card analysis-card">
            <p>No insights are available yet. They will appear after a real report upload.</p>
          </div>
        </section>

        <section id="privacy" className="section">
          <div className="section-heading">
            <span className="eyebrow"><InlineIcon>🛡️</InlineIcon> {t.privacyTitle}</span>
            <h2>{t.privacyTitle}</h2>
            <p>{t.privacyText}</p>
          </div>

          <div className="privacy-grid">
            <div className="glass-card privacy-card">
              <h3>End-to-end encryption</h3>
              <p>Files are protected using encrypted transport and secure storage practices.</p>
            </div>
            <div className="glass-card privacy-card">
              <h3>Secure report storage</h3>
              <p>Uploaded information is retained with access controls and least-privilege handling.</p>
            </div>
            <div className="glass-card privacy-card">
              <h3>Confidential healthcare data</h3>
              <p>All content is treated as sensitive and is not shared without clear consent.</p>
            </div>
          </div>
        </section>

        <section id="faq" className="section">
          <div className="section-heading">
            <span className="eyebrow"><InlineIcon>⚠️</InlineIcon> {t.faqTitle}</span>
            <h2>{t.faqTitle}</h2>
            <p>Answers will appear here when the experience is connected to a real support flow.</p>
          </div>

          <div className="glass-card analysis-card">
            <p>No FAQ content is available yet.</p>
          </div>
        </section>

        <section id="profile" className="section">
          <div className="section-heading">
            <span className="eyebrow"><InlineIcon>❤</InlineIcon> {t.profileTitle}</span>
            <h2>{t.profileTitle}</h2>
            <p>{t.profileText}</p>
          </div>

          <div className="glass-card analysis-card">
            <p>Your profile information will appear only after a real report is uploaded.</p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>
          <a href="#overview" className="brand footer-brand">
            <span className="brand-mark"><InlineIcon>♡</InlineIcon></span>
            <span>{t.brand}</span>
          </a>
          <p>{t.footerText}</p>
          <a className="footer-email" href="mailto:azlanm2709@gmail.com">azlanm2709@gmail.com</a>
        </div>
        <div className="footer-links">
          <a href="#overview">Quick links</a>
          <a href="#privacy">Privacy policy</a>
          <a href="#faq">Terms & conditions</a>
        </div>
      </footer>
    </div>
  )
}

export default App
