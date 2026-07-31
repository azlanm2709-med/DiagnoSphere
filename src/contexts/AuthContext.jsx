import { createContext, useContext, useEffect, useState } from 'react'

const AUTH_USER_KEY = 'diagnoSphereAuthUser'
const AUTH_USERS_KEY = 'diagnoSphereUsers'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const stored = localStorage.getItem(AUTH_USER_KEY)
    if (stored) {
      try {
        setUser(JSON.parse(stored))
      } catch {
        localStorage.removeItem(AUTH_USER_KEY)
      }
    }
  }, [])

  const persistUser = (nextUser) => {
    if (nextUser) {
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(nextUser))
    } else {
      localStorage.removeItem(AUTH_USER_KEY)
    }
  }

  const signIn = ({ email, password }) => {
    const users = JSON.parse(localStorage.getItem(AUTH_USERS_KEY) || '[]')
    const account = users.find(
      (entry) => entry.email.toLowerCase() === email.toLowerCase() && entry.password === password,
    )

    if (!account) {
      throw new Error('We could not match those credentials. Please try again or create an account.')
    }

    const authenticatedUser = {
      name: account.name,
      email: account.email,
      preferredLanguage: account.preferredLanguage || 'en',
      createdAt: account.createdAt,
    }

    setUser(authenticatedUser)
    persistUser(authenticatedUser)
    return authenticatedUser
  }

  const signUp = ({ name, email, password, preferredLanguage }) => {
    if (!name || !email || !password || !preferredLanguage) {
      throw new Error('Please provide a name, an email address, a password, and your preferred language.')
    }

    const normalizedEmail = email.trim().toLowerCase()
    const users = JSON.parse(localStorage.getItem(AUTH_USERS_KEY) || '[]')
    const existing = users.find((entry) => entry.email === normalizedEmail)

    if (existing) {
      throw new Error('An account with that email already exists. Please sign in instead.')
    }

    const newAccount = {
      name: name.trim(),
      email: normalizedEmail,
      password,
      preferredLanguage,
      createdAt: new Date().toISOString(),
    }

    const updatedUsers = [newAccount, ...users]
    localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(updatedUsers))

    const authenticatedUser = {
      name: newAccount.name,
      email: newAccount.email,
      preferredLanguage: newAccount.preferredLanguage,
      createdAt: newAccount.createdAt,
    }

    setUser(authenticatedUser)
    persistUser(authenticatedUser)
    return authenticatedUser
  }

  const signOut = () => {
    setUser(null)
    localStorage.removeItem(AUTH_USER_KEY)
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: Boolean(user), signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
