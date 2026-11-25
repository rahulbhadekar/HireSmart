
import { useState } from 'react'
import useAuth from '@/hooks/useAuth'

import {
  getAccessToken,
  getRefreshToken,
  setTokens,
} from '@/services/tokenService'

import { getCurrentUser } from '@/services/authService'
import { getApiErrorMessage } from '@/utils/apiError'

function AuthTestPage() {
  const {
    user,
    loading,
    isAuthenticated,
    login,
    logout,
  } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleLogin(event) {
    event.preventDefault()
    setMessage('')

    try {
      await login({ email, password })

      setPassword('')
      setMessage('Login successful.')
    } catch (error) {
      setMessage(getApiErrorMessage(error))
    }
  }

  async function testProtectedApi() {
    setBusy(true)

    try {
      await getCurrentUser()

      setMessage('Protected API request successful.')
    } catch (error) {
      setMessage(getApiErrorMessage(error))
    } finally {
      setBusy(false)
    }
  }

  async function testTokenRefresh() {
    setBusy(true)

    try {
      setTokens('invalid-access-token')

      await getCurrentUser()

      setMessage(
        getAccessToken() !== 'invalid-access-token'
          ? 'Automatic token refresh successful.'
          : 'Token refresh test failed.',
      )
    } catch (error) {
      setMessage(getApiErrorMessage(error))
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-12">

      <div className="app-card w-full max-w-xl space-y-6">

        <h1 className="text-3xl font-bold text-heading">
          Authentication Test
        </h1>

        <p className="text-body">
          Test HireSmart JWT authentication and session management.
        </p>

        <div className="rounded-xl bg-background p-4">
          <p>
            Authenticated: {isAuthenticated ? 'Yes' : 'No'}
          </p>

          <p>
            Access Token: {getAccessToken() ? 'Available' : 'Not available'}
          </p>

          <p>
            Refresh Token: {getRefreshToken() ? 'Available' : 'Not available'}
          </p>
        </div>

        {isAuthenticated ? (
          <div className="space-y-4">

            <div className="rounded-xl border border-green-200 bg-green-50 p-4">
              <p>User ID: {user.id}</p>
              <p>Email: {user.email}</p>
              <p>Role: {user.role}</p>
            </div>

            <button
              type="button"
              disabled={busy}
              onClick={testProtectedApi}
              className="btn-primary w-full"
            >
              Test Protected API
            </button>

            <button
              type="button"
              disabled={busy}
              onClick={testTokenRefresh}
              className="btn-secondary w-full"
            >
              Test Automatic Token Refresh
            </button>

            <button
              type="button"
              disabled={busy}
              onClick={() => {
                logout()
                setMessage('Logout successful.')
              }}
              className="w-full rounded-xl bg-red-600 px-4 py-3 text-white"
            >
              Logout
            </button>

          </div>
        ) : (
          <form
            onSubmit={handleLogin}
            className="space-y-4"
          >
            <input
              type="email"
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
              placeholder="Email address"
              autoComplete="email"
              aria-label="Email address"
              required
              className="w-full rounded-xl border p-3"
            />

            <input
              type="password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              placeholder="Password"
              autoComplete="current-password"
              aria-label="Password"
              required
              className="w-full rounded-xl border p-3"
            />

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full"
            >
              {loading ? 'Please wait...' : 'Test Login'}
            </button>

          </form>
        )}

        {message && (
          <div
            role="status"
            className="rounded-xl border bg-background p-4"
          >
            {message}
          </div>
        )}

      </div>

    </main>
  )
}

export default AuthTestPage
