import { useEffect, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import { AuthProvider } from './contexts/AuthContext.jsx'
import { ReportsProvider } from './contexts/ReportsContext.jsx'
import AppRoutes from './AppRoutes.jsx'
import Home from './pages/Home.jsx'
import Upload from './pages/Upload.jsx'
import Analysis from './pages/Analysis.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Insights from './pages/Insights.jsx'
import Privacy from './pages/Privacy.jsx'
import FAQ from './pages/FAQ.jsx'
import Profile from './pages/Profile.jsx'
import SignIn from './pages/SignIn.jsx'
import SignUp from './pages/SignUp.jsx'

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
  hi: {
    brand: 'DiagnoSphere',
    nav: [
      { id: 'overview', label: 'सारांश' },
      { id: 'upload', label: 'अपलोड' },
      { id: 'analysis', label: 'विश्लेषण' },
      { id: 'dashboard', label: 'डैशबोर्ड' },
      { id: 'insights', label: 'इनसाइट्स' },
      { id: 'privacy', label: 'गोपनीयता' },
      { id: 'profile', label: 'प्रोफ़ाइल' },
    ],
    heroEyebrow: 'AI-आधारित मेडिकल रिपोर्ट स्पष्टता',
    heroTitle: 'अपने स्वास्थ्य रिपोर्ट को स्पष्ट और आरामदायक मार्गदर्शन के साथ समझें।',
    heroText:
      'स्कैन, लैब, या मेडिकल दस्तावेज़ अपलोड करें और आश्वासन, शिक्षा, और अगले कदम योजना के लिए आसान सारांश प्राप्त करें।',
    heroPrimary: 'रिपोर्ट अपलोड करें',
    heroSecondary: 'इनसाइट्स देखें',
    installApp: 'ऐप इंस्टॉल करें',
    badge1: 'गोपनीयता सुरक्षित',
    badge2: 'तत्काल सारांश',
    badge3: 'विश्वसनीय मार्गदर्शन',
    uploadTitle: 'अपनी मेडिकल रिपोर्ट सुरक्षित रूप से अपलोड करें',
    uploadText:
      'PDF, PNG, या JPG ड्रैग और ड्रॉप करें। फाइलें निजी रहती हैं और केवल संरचना और संदर्भ के लिए देखी जाती हैं।',
    browseFiles: 'फ़ाइल ब्राउज़ करें',
    uploadReady: 'अपलोड पूरा हुआ',
    recentUploads: 'हाल की अपलोड्स',
    analysisTitle: 'AI रिपोर्ट विश्लेषण',
    analysisSubtitle: 'शैक्षिक समीक्षा केवल — निदान नहीं।',
    disclaimer: 'मेडिकल डिस्क्लेमर',
    disclaimerText:
      'सभी AI-जनित सामग्री जानकारीमूलक है और इसे लाइसेंस प्राप्त हेल्थकेयर प्रोफेशनल के साथ चर्चा करनी चाहिए।',
    healthSummary: 'रिपोर्ट अवलोकन',
    importantValues: 'रिपोर्ट विवरण',
    abnormalValues: 'महत्वपूर्ण नोट्स',
    glossaryTitle: 'मेडिकल शब्दावली',
    glossaryText: 'जटिल शब्दों को सरल भाषा में समझाया गया।',
    timelineTitle: 'स्वास्थ्य समयरेखा',
    timelineText: 'आपकी समयरेखा पहली रिपोर्ट अपलोड होने तक खाली रहेगी।',
    insightsTitle: 'AI इनसाइट्स',
    insightsText: 'पहली रिपोर्ट अपलोड के बाद शैक्षिक सुझाव यहां दिखाई देंगे।',
    privacyTitle: 'गोपनीयता और सुरक्षा',
    privacyText: 'आपकी मेडिकल जानकारी को सावधानीपूर्वक सुरक्षित रखा जाना चाहिए।',
    faqTitle: 'अक्सर पूछे जाने वाले प्रश्न',
    profileTitle: 'प्रोफ़ाइल',
    profileText: 'आपकी पसंदीदा भाषा व्याख्याओं और मार्गदर्शन पर लागू होती है।',
    footerText: 'सुकून से समझने और भरोसेमंद अगले कदमों के लिए डिज़ाइन।',
  },
  all: {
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
    badge1: 'Privacy-ready protection',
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

  const t = languageContent[language] || languageContent.en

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

  return (
    <AuthProvider>
      <ReportsProvider>
        <div className="app-shell">
          {!isTouchDevice && <div className="cursor-follower" style={{ transform: `translate(${cursorPosition.x}px, ${cursorPosition.y}px)` }} />}

          <Routes>
            <Route
              path="/"
              element={
                <AppRoutes
                  t={t}
                  installReady={installReady}
                  handleInstall={handleInstall}
                  language={language}
                  setLanguage={setLanguage}
                  isMenuOpen={isMenuOpen}
                  setIsMenuOpen={setIsMenuOpen}
                />
              }
            >
              <Route index element={<Home t={t} />} />
              <Route path="upload" element={<Upload t={t} />} />
              <Route path="analysis" element={<Analysis t={t} />} />
              <Route path="dashboard" element={<Dashboard t={t} />} />
              <Route path="insights" element={<Insights t={t} />} />
              <Route path="privacy" element={<Privacy t={t} />} />
              <Route path="faq" element={<FAQ t={t} />} />
              <Route path="profile" element={<Profile t={t} />} />
              <Route path="signin" element={<SignIn t={t} />} />
              <Route path="signup" element={<SignUp t={t} />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </div>
      </ReportsProvider>
    </AuthProvider>
  )
}

export default App
