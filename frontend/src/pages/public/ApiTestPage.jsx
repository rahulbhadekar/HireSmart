
import { useState } from 'react'
import {
  Server,
  CheckCircle2,
  XCircle,
  LoaderCircle,
} from 'lucide-react'

import api from '@/services/api'
import config from '@/constants/config'
import { getApiErrorMessage } from '@/utils/apiError'

function ApiTestPage() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  async function testConnection() {
    setLoading(true)
    setResult(null)

    const startTime = performance.now()

    try {
      const response = await api.get('/jobs/')

      setResult({
        connected: true,
        status: response.status,
        message: 'Backend connected successfully.',
        duration: Math.round(performance.now() - startTime),
      })
    } catch (error) {
      const status = error.response?.status

      setResult({
        connected: Boolean(error.response),
        status: status || 'No response',
        message: getApiErrorMessage(error),
        duration: Math.round(performance.now() - startTime),
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-12">

      <div className="app-card w-full max-w-2xl">

        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-ai-light text-ai">
          <Server size={32} />
        </div>

        <h1 className="text-3xl font-bold text-heading">
          API Connection Test
        </h1>

        <p className="mt-3 text-body">
          Verify communication between the HireSmart
          React frontend and Django REST backend.
        </p>

        <div className="mt-6 rounded-xl bg-background p-4">

          <p className="text-sm text-muted">
            Backend API URL
          </p>

          <p className="mt-2 break-all font-mono font-medium text-heading">
            {config.API_BASE_URL}
          </p>

        </div>

        <button
          type="button"
          onClick={testConnection}
          disabled={loading}
          className="btn-primary mt-6 w-full"
        >
          {loading ? (
            <>
              <LoaderCircle
                size={20}
                className="animate-spin"
              />
              Testing Connection...
            </>
          ) : (
            'Test Backend Connection'
          )}
        </button>

        {result && (
          <div
            className={`mt-6 rounded-xl border p-5 ${
              result.connected
                ? 'border-green-200 bg-green-50'
                : 'border-red-200 bg-red-50'
            }`}
          >

            <div className="flex items-center gap-3">

              {result.connected ? (
                <CheckCircle2
                  className="text-success"
                  size={26}
                />
              ) : (
                <XCircle
                  className="text-danger"
                  size={26}
                />
              )}

              <h2 className="font-semibold text-heading">
                {result.connected
                  ? 'Backend Reachable'
                  : 'Connection Failed'}
              </h2>

            </div>

            <div className="mt-4 space-y-2 text-sm">

              <p>HTTP Status: {result.status}</p>

              <p>Response Time: {result.duration} ms</p>

              <p>{result.message}</p>

            </div>

          </div>
        )}

      </div>

    </main>
  )
}

export default ApiTestPage
