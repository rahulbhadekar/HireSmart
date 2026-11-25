import axios from 'axios'

export function getApiErrorMessage(error) {
  if (!axios.isAxiosError(error)) {
    return 'An unexpected error occurred. Please try again.'
  }

  if (
    error.code === 'ECONNABORTED' ||
    error.code === 'ETIMEDOUT'
  ) {
    return 'The request timed out. Please try again.'
  }

  if (!error.response) {
    return 'Unable to connect to the server. Please check your connection.'
  }

  const { status, data } = error.response

  if (status >= 500) {
    return 'Something went wrong on the server. Please try again later.'
  }

  if (typeof data?.detail === 'string') {
    return data.detail
  }

  if (typeof data?.message === 'string') {
    return data.message
  }

  if (status === 400 && data && typeof data === 'object') {
    const messages = Object.values(data)
      .flat()
      .filter((message) => typeof message === 'string')

    if (messages.length > 0) {
      return messages.join(' ')
    }
  }

  switch (status) {
    case 400:
      return 'Please check the information you entered.'

    case 401:
      return 'Authentication is required.'

    case 403:
      return 'You do not have permission to perform this action.'

    case 404:
      return 'The requested resource was not found.'

    case 409:
      return 'This request conflicts with existing information.'

    case 429:
      return 'Too many requests. Please try again later.'

    default:
      return 'Request failed. Please try again.'
  }
}