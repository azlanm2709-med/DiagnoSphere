import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext.jsx'
import { languageLabels } from '../utils/languageOptions.js'

const Profile = ({ t }) => {
  const { user, isAuthenticated, signOut } = useAuth()
  const [showDetail, setShowDetail] = useState(true)

  if (!isAuthenticated) {
    return (
      <main className="page-content">
        <section className="section">
          <div className="section-heading">
            <span className="eyebrow"><span aria-hidden="true">❤</span> {t.profileTitle}</span>
            <h2>{t.profileTitle}</h2>
            <p>{t.profileText}</p>
          </div>

          <div className="glass-card analysis-card">
            <p>Sign in or create an account to access your profile and saved report activity.</p>
            <div className="action-row">
              <a className="btn btn-primary" href="/signin">
                Sign In
              </a>
              <a className="btn btn-secondary" href="/signup">
                Create Account
              </a>
            </div>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="page-content">
      <section className="section">
        <div className="section-heading">
          <span className="eyebrow"><span aria-hidden="true">❤</span> {t.profileTitle}</span>
          <h2>{user.name}</h2>
          <p>{t.profileText}</p>
        </div>

        <div className="profile-card glass-card">
          <div>
            <p><strong>Name</strong></p>
            <h3>{user.name}</h3>
          </div>
          <div>
            <p><strong>Email</strong></p>
            <h3>{user.email}</h3>
          </div>
          <div>
            <p><strong>Preferred language</strong></p>
            <h3>{languageLabels[user.preferredLanguage] || user.preferredLanguage}</h3>
          </div>
          <div>
            <p><strong>Member since</strong></p>
            <h3>{new Date(user.createdAt).toLocaleDateString()}</h3>
          </div>
        </div>

        <div className="glass-card analysis-card">
          <p>Your profile is private and displayed only when you are signed in.</p>
          <button className="btn btn-secondary" type="button" onClick={signOut}>
            Logout
          </button>
        </div>
      </section>
    </main>
  )
}

export default Profile
