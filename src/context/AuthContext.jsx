import { useEffect, useState } from 'react'
import { login as loginRequest, getProfile } from '../api/client'
import { AuthContext } from './auth-context'

const STORAGE_KEY = 'product-app.access_token'

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(STORAGE_KEY))
  const [user, setUser] = useState(null)
  const [isCheckingSession, setIsCheckingSession] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function restoreSession() {
      if (!token) {
        setIsCheckingSession(false)
        return
      }
      try {
        const profile = await getProfile(token)
        if (!cancelled) setUser(profile)
      } catch {
        if (!cancelled) {
          setToken(null)
          localStorage.removeItem(STORAGE_KEY)
        }
      } finally {
        if (!cancelled) setIsCheckingSession(false)
      }
    }

    restoreSession()
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function login(username, password) {
    const { access_token } = await loginRequest(username, password)
    const profile = await getProfile(access_token)
    setToken(access_token)
    setUser(profile)
    localStorage.setItem(STORAGE_KEY, access_token)
    return profile
  }

  function logout() {
    setToken(null)
    setUser(null)
    localStorage.removeItem(STORAGE_KEY)
  }

  const value = {
    token,
    user,
    isAuthenticated: Boolean(token),
    isCheckingSession,
    login,
    logout
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}


