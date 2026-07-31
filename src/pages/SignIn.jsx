import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'
import Toast from '../components/Toast.jsx'

const SignIn = ({ t }) => {
  const navigate = useNavigate()
  const { signIn } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [toast, setToast] = useState(null)

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      await signIn({ email, password })
      setToast({ type: 'success', message: 'Signed in successfully.' })
      setTimeout(() => navigate('/profile'), 600)
    } catch (error) {
      setToast({ type: 'error', message: error.message })
    }
  }

  return (
    <main className="page-content">
      <section className="section">
        <div className="section-heading">
          <span className="eyebrow">Sign in</span>
          <h2>Welcome back</h2>
          <p>Enter your credentials to access your profile and saved reports.</p>
        </div>

        <form className="auth-card glass-card" onSubmit={handleSubmit}>
          <label>
            Email address
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          </label>
          <label>
            Password
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={6} />
          </label>
          <button className="btn btn-primary" type="submit">
            Sign In
          </button>
          <button className="btn btn-secondary" type="button" onClick={() => navigate('/signup')}>
            Create account
          </button>
        </form>
      </section>

      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
    </main>
  )
}

export default SignIn
