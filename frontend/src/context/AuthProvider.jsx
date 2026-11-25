
import { useEffect, useState, useCallback } from 'react'

import AuthContext from '@/context/AuthContext'

import {
  loginUser,
  getCurrentUser,
} from '@/services/authService'

import {
  setTokens,
  clearTokens,
  hasSession,
  getRefreshToken,
  AUTH_EVENT,
} from '@/services/tokenService'

function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [sessionError, setSessionError] = useState(null)

  // ==========================================
  // Restore Existing Session
  // ==========================================

  useEffect(() => {
    let active = true

    function handleSessionCleared() {
      setUser(null)
    }

    window.addEventListener(
      AUTH_EVENT,
      handleSessionCleared,
    )

    async function restoreSession() {
      try {
        if (hasSession()) {
          const currentUser = await getCurrentUser()

          if (active && hasSession()) {
            setUser(currentUser)
          }
        }
      } catch (error) {
        if (active) {
          setSessionError(error)

          if ([401, 403].includes(error.response?.status)) {
            clearTokens()
          }
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    restoreSession()

    return () => {
      active = false

      window.removeEventListener(
        AUTH_EVENT,
        handleSessionCleared,
      )
    }
  }, [])

  // ==========================================
  // User Login
  // ==========================================

  const login = useCallback(async (credentials) => {
    setLoading(true)
    setSessionError(null)

    try {
      const tokens = await loginUser(credentials)

      setTokens(tokens.access, tokens.refresh)

      const currentUser = await getCurrentUser()

      setUser(currentUser)

      return currentUser
    } catch (error) {
      clearTokens()
      setUser(null)

      throw error
    } finally {
      setLoading(false)
    }
  }, [])

  // ==========================================
  // Step 251 - Refresh Current User
  // ==========================================

  const refreshUser = useCallback(async () => {
    const sessionToken = getRefreshToken()

    if (!sessionToken) {
      return null
    }

    const currentUser = await getCurrentUser()

    // Prevent restoring an old session after logout
    // or after another user has logged in.

    if (getRefreshToken() !== sessionToken) {
      return null
    }

    setUser(currentUser)
    setSessionError(null)

    return currentUser
  }, [])

  // ==========================================
  // User Logout
  // ==========================================

  const logout = useCallback(() => {
    clearTokens()
    setUser(null)
    setSessionError(null)
  }, [])

  // ==========================================
  // Authentication Context
  // ==========================================

  const value = {
    user,
    loading,
    sessionError,
    isAuthenticated: Boolean(user),
    login,
    logout,
    refreshUser,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
