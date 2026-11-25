
import api from '@/services/api'

// ==========================================
// Candidate Dashboard API
// ==========================================

export async function getCandidateDashboard({
  signal,
} = {}) {
  const response = await api.get(
    '/candidates/dashboard/',
    { signal }
  )

  const dashboard = response.data?.dashboard

  if (
    !dashboard ||
    typeof dashboard !== 'object' ||
    Array.isArray(dashboard) ||
    !dashboard.statistics
  ) {
    throw new Error(
      'Invalid candidate dashboard response.'
    )
  }

  return dashboard
}

// ==========================================
// Candidate Profile - GET
// ==========================================

export async function getCandidateProfile({
  signal,
} = {}) {
  const response = await api.get(
    '/candidates/profile/',
    { signal }
  )

  const profile = response.data

  if (
    !profile ||
    typeof profile !== 'object' ||
    Array.isArray(profile) ||
    !Number.isInteger(profile.id) ||
    typeof profile.email !== 'string'
  ) {
    throw new Error(
      'Invalid candidate profile response.'
    )
  }

  return profile
}

// ==========================================
// Candidate Profile - PATCH
// ==========================================

export async function updateCandidateProfile(
  profileData,
  { signal } = {}
) {
  if (
    !profileData ||
    typeof profileData !== 'object' ||
    Array.isArray(profileData)
  ) {
    throw new Error(
      'Valid profile data is required.'
    )
  }

  const response = await api.patch(
    '/candidates/profile/',
    profileData,
    { signal }
  )

  const profile = response.data

  if (
    !profile ||
    typeof profile !== 'object' ||
    Array.isArray(profile) ||
    !Number.isInteger(profile.id) ||
    typeof profile.email !== 'string'
  ) {
    throw new Error(
      'Invalid candidate profile update response.'
    )
  }

  return profile
}
