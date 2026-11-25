
import api from '@/services/api'


// ==========================================
// Response Validation Helpers
// ==========================================

function validateExperienceList(data, message) {
  const experiences = Array.isArray(data)
    ? data
    : data?.results

  if (!Array.isArray(experiences)) {
    throw new Error(message)
  }

  return experiences
}


function validateExperience(data, message) {
  if (
    !data ||
    typeof data !== 'object' ||
    Array.isArray(data) ||
    !Number.isInteger(data.id)
  ) {
    throw new Error(message)
  }

  return data
}


function validateExperienceId(id) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error(
      'A valid experience record ID is required.'
    )
  }
}


function validateExperienceData(data, message) {
  if (
    !data ||
    typeof data !== 'object' ||
    Array.isArray(data)
  ) {
    throw new Error(message)
  }
}


// ==========================================
// Candidate Experience - GET
// ==========================================

export async function getCandidateExperiences({
  signal,
} = {}) {
  const response = await api.get(
    '/candidates/experience/',
    { signal }
  )

  return validateExperienceList(
    response.data,
    'Invalid candidate experience list response.'
  )
}


// ==========================================
// Candidate Experience - POST
// ==========================================

export async function addCandidateExperience(
  experienceData,
  { signal } = {}
) {
  validateExperienceData(
    experienceData,
    'Valid experience data is required.'
  )

  const response = await api.post(
    '/candidates/experience/',
    experienceData,
    { signal }
  )

  return validateExperience(
    response.data,
    'Invalid experience creation response.'
  )
}


// ==========================================
// Candidate Experience - GET by ID
// ==========================================

export async function getCandidateExperience(
  id,
  { signal } = {}
) {
  validateExperienceId(id)

  const response = await api.get(
    `/candidates/experience/${id}/`,
    { signal }
  )

  return validateExperience(
    response.data,
    'Invalid experience detail response.'
  )
}


// ==========================================
// Candidate Experience - PATCH
// ==========================================

export async function updateCandidateExperience(
  id,
  experienceData,
  { signal } = {}
) {
  validateExperienceId(id)

  validateExperienceData(
    experienceData,
    'Valid experience update data is required.'
  )

  const response = await api.patch(
    `/candidates/experience/${id}/`,
    experienceData,
    { signal }
  )

  return validateExperience(
    response.data,
    'Invalid experience update response.'
  )
}


// ==========================================
// Candidate Experience - DELETE
// ==========================================

export async function deleteCandidateExperience(
  id,
  { signal } = {}
) {
  validateExperienceId(id)

  await api.delete(
    `/candidates/experience/${id}/`,
    { signal }
  )

  return true
}
