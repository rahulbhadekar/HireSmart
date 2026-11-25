
import axios from 'axios'
import config from '@/constants/config'

import {
  getAccessToken,
  getRefreshToken,
  setTokens,
  clearTokens,
} from '@/services/tokenService'

const api = axios.create({
  baseURL: config.API_BASE_URL,
  timeout: config.API_TIMEOUT,
  headers: {
    Accept: 'application/json',
  },
})

export const publicApi = axios.create({
  baseURL: config.API_BASE_URL,
  timeout: config.API_TIMEOUT,
  headers: {
    Accept: 'application/json',
  },
})

let refreshPromise = null

// Attach access token to outgoing requests
api.interceptors.request.use(
  (request) => {
    const accessToken = getAccessToken()

    if (accessToken) {
      request.headers.Authorization =
        `Bearer ${accessToken}`
    }

    return request
  },
  (error) => Promise.reject(error),
)

// Handle expired access tokens
api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config

    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry
    ) {
      return Promise.reject(error)
    }

    const refreshToken = getRefreshToken()

    if (!refreshToken) {
      clearTokens()
      return Promise.reject(error)
    }

    originalRequest._retry = true

    // Another request may have already refreshed the token
    const currentAccess = getAccessToken()

    if (
      currentAccess &&
      originalRequest.headers.Authorization !==
        `Bearer ${currentAccess}`
    ) {
      return api(originalRequest)
    }

    try {
      if (!refreshPromise) {
        refreshPromise = publicApi
          .post('/auth/token/refresh/', {
            refresh: refreshToken,
          })
          .then(({ data }) => {
            // Do not restore an old session after logout
            if (getRefreshToken() !== refreshToken) {
              throw new Error('Session changed')
            }

            setTokens(
              data.access,
              data.refresh || refreshToken,
            )

            return data.access
          })
          .finally(() => {
            refreshPromise = null
          })
      }

      const newAccessToken = await refreshPromise

      if (getAccessToken() !== newAccessToken) {
        return Promise.reject(error)
      }

      return api(originalRequest)
    } catch (refreshError) {
      if (
        getRefreshToken() === refreshToken &&
        [400, 401, 403].includes(
          refreshError.response?.status,
        )
      ) {
        clearTokens()
      }

      return Promise.reject(refreshError)
    }
  },
)

export default api
