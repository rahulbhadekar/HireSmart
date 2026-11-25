
import api from '@/services/api'


// ==========================================
// Response Validation Helpers
// ==========================================

function validateEducationList(data, message) {
  const educations = Array.isArray(data)
    ? data
    : data?.results

  if (!Array.isArray(educations)) {
    throw new Error(message)
  }

  return educations
}


function validateEducation(data, message) {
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


function validateEducationId(id) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error(
      'A valid education record ID is required.'
    )
  }
}


// ==========================================
// Candidate Education - GET
// ==========================================

export async function getCandidateEducations({
  signal,
} = {}) {
  const response = await api.get(
    '/candidates/education/',
    { signal }
  )

  return validateEducationList(
    response.data,
    'Invalid candidate education list response.'
  )
}


// ==========================================
// Candidate Education - POST
// ==========================================

export async function addCandidateEducation(
  educationData,
  { signal } = {}
) {
  if (
    !educationData ||
    typeof educationData !== 'object' ||
    Array.isArray(educationData)
  ) {
    throw new Error(
      'Valid education data is required.'
    )
  }

  const response = await api.post(
    '/candidates/education/',
    educationData,
    { signal }
  )

  return validateEducation(
    response.data,
    'Invalid education creation response.'
  )
}


// ==========================================
// Candidate Education - GET by ID
// ==========================================

export async function getCandidateEducation(
  id,
  { signal } = {}
) {
  validateEducationId(id)

  const response = await api.get(
    `/candidates/education/${id}/`,
    { signal }
  )

  return validateEducation(
    response.data,
    'Invalid education detail response.'
  )
}


// ==========================================
// Candidate Education - PATCH
// ==========================================

export async function updateCandidateEducation(
  id,
  educationData,
  { signal } = {}
) {
  validateEducationId(id)

  if (
    !educationData ||
    typeof educationData !== 'object' ||
    Array.isArray(educationData)
  ) {
    throw new Error(
      'Valid education update data is required.'
    )
  }

  const response = await api.patch(
    `/candidates/education/${id}/`,
    educationData,
    { signal }
  )

  return validateEducation(
    response.data,
    'Invalid education update response.'
  )
}


// ==========================================
// Candidate Education - DELETE
// ==========================================

export async function deleteCandidateEducation(
  id,
  { signal } = {}
) {
  validateEducationId(id)

  await api.delete(
    `/candidates/education/${id}/`,
    { signal }
  )

  return true
}
