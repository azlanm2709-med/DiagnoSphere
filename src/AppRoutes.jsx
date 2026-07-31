import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext.jsx'
import { languageOptions } from './utils/languageOptions.js'

const AppRoutes = ({ t, onInstallReady, installReady, handleInstall, language, setLanguage, isMenuOpen, setIsMenuOpen }) => {
  const { isAuthenticated } = useAuth()

  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink to="/" className="brand" onClick={() => setIsMenuOpen(false)}>
          <span className="brand-mark">♡</span>
          <span>{t.brand}</span>
        </NavLink>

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
            <NavLink
              key={item.id}
              to={item.id === 'overview' ? '/' : `/${item.id}`}
              className={({ isActive }) => (isActive ? 'active-nav' : '')}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          {!isAuthenticated && (
            <>
              <NavLink to="/signin" onClick={() => setIsMenuOpen(false)}>
                Sign In
              </NavLink>
              <NavLink to="/signup" onClick={() => setIsMenuOpen(false)}>
                Sign Up
              </NavLink>
            </>
          )}
        </nav>

        <div className="topbar-actions">
          {installReady && (
            <button type="button" className="btn btn-secondary small" onClick={handleInstall}>
              {t.installApp}
            </button>
          )}
          <select className="language-select" value={language} onChange={(event) => setLanguage(event.target.value)}>
            {languageOptions.map(({ code, label }) => (
              <option key={code} value={code}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </header>

      <Outlet />
    </div>
  )
}

export default AppRoutes
