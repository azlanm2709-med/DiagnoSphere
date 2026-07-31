import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'
import Toast from '../components/Toast.jsx'
import { languageOptions } from '../utils/languageOptions.js'

const SignUp = ({ t }) => {
  const navigate = useNavigate()
  const { signUp } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [preferredLanguage, setPreferredLanguage] = useState('en')
  const [toast, setToast] = useState(null)

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      await signUp({ name, email, password, preferredLanguage })
      setToast({ type: 'success', message: 'Account created successfully.' })
      setTimeout(() => navigate('/profile'), 600)
    } catch (error) {
      setToast({ type: 'error', message: error.message })
    }
  }

  return (
    <main className="page-content">
      <section className="section">
        <div className="section-heading">
          <span className="eyebrow">Create account</span>
          <h2>Start with a secure profile</h2>
          <p>Create a local account so your profile stays available after refresh.</p>
        </div>

        <form className="auth-card glass-card" onSubmit={handleSubmit}>
          <label>
            Full name
            <input type="text" value={name} onChange={(event) => setName(event.target.value)} required />
          </label>
          <label>
            Email address
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          </label>
          <label>
            Password
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={6} />
          </label>
          <label>
            Preferred language
            <select value={preferredLanguage} onChange={(event) => setPreferredLanguage(event.target.value)}>
              {languageOptions.map(({ code, label }) => (
                <option key={code} value={code}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <button className="btn btn-primary" type="submit">
            Create account
          </button>
          <button className="btn btn-secondary" type="button" onClick={() => navigate('/signin')}>
            Sign in instead
          </button>
        </form>
      </section>

      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
    </main>
  )
}

export default SignUp
