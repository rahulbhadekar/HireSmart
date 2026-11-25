
import api, { publicApi } from '@/services/api'

// Login
export async function loginUser(credentials) {
  const response = await publicApi.post(
    '/auth/login/',
    credentials,
  )

  return response.data
}

// Current logged-in user
export async function getCurrentUser() {
  const response = await api.get('/auth/me/')

  return response.data
}

// Candidate registration
export async function registerCandidate(userData) {
  const response = await publicApi.post(
    '/auth/register/candidate/',
    userData,
  )

  return response.data
}

// Recruiter registration
export async function registerRecruiter(userData) {
  const response = await publicApi.post(
    '/auth/register/recruiter/',
    userData,
  )

  return response.data
}

// Role-based registration
export async function registerUser(role, userData) {
  switch (role) {
    case 'CANDIDATE':
      return registerCandidate(userData)

    case 'RECRUITER':
      return registerRecruiter(userData)

    default:
      throw new Error('Invalid registration role.')
  }
}
