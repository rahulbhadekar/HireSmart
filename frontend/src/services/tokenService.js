const ACCESS_TOKEN_KEY = 'hiresmart_access_token'
const REFRESH_TOKEN_KEY = 'hiresmart_refresh_token'
const AUTH_EVENT = 'hiresmart-auth-change'

export function getAccessToken() {
  return localStorage.getItem(ACCESS_TOKEN_KEY)
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH_TOKEN_KEY)
}

export function setTokens(access, refresh) {
  if (access) {
    localStorage.setItem(ACCESS_TOKEN_KEY, access)
  }

  if (refresh) {
    localStorage.setItem(REFRESH_TOKEN_KEY, refresh)
  }
}

export function clearTokens() {
  localStorage.removeItem(ACCESS_TOKEN_KEY)
  localStorage.removeItem(REFRESH_TOKEN_KEY)

  window.dispatchEvent(new Event(AUTH_EVENT))
}

export function hasSession() {
  return Boolean(getRefreshToken())
}

export { AUTH_EVENT }