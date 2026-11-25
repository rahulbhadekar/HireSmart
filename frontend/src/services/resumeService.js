
import api from '@/services/api'


// ==========================================
// Resume Validation Helpers
// ==========================================

function validateResumeId(id) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error('A valid resume ID is required.')
  }
}


function validateResume(data, message) {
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


function validateResumeList(data, message) {
  const resumes = Array.isArray(data)
    ? data
    : data?.results

  if (!Array.isArray(resumes)) {
    throw new Error(message)
  }

  return resumes
}


// ==========================================
// Upload Resume
// POST /api/resumes/upload/
// ==========================================

export async function uploadResume(file, { signal } = {}) {
  if (!(file instanceof File)) {
    throw new Error('Please select a valid PDF file.')
  }

  if (!file.name.toLowerCase().endsWith('.pdf')) {
    throw new Error('Only PDF files are allowed.')
  }

  if (file.size === 0) {
    throw new Error('Resume file cannot be empty.')
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error('Resume file must not exceed 5 MB.')
  }

  const formData = new FormData()
  formData.append('file', file)

  const response = await api.post(
    '/resumes/upload/',
    formData,
    { signal }
  )

  return validateResume(
    response.data,
    'Invalid resume upload response.'
  )
}


// ==========================================
// Get My Resumes
// GET /api/resumes/my-resumes/
// ==========================================

export async function getMyResumes({ signal } = {}) {
  const response = await api.get(
    '/resumes/my-resumes/',
    { signal }
  )

  return validateResumeList(
    response.data,
    'Invalid resume list response.'
  )
}


// ==========================================
// Get Resume Details
// GET /api/resumes/:id/
// ==========================================

export async function getResumeDetails(id, { signal } = {}) {
  validateResumeId(id)

  const response = await api.get(
    `/resumes/${id}/`,
    { signal }
  )

  return validateResume(
    response.data,
    'Invalid resume detail response.'
  )
}


// ==========================================
// Download Resume
// GET /api/resumes/:id/download/
// ==========================================

export async function downloadResume(id, { signal } = {}) {
  validateResumeId(id)

  const response = await api.get(
    `/resumes/${id}/download/`,
    {
      responseType: 'blob',
      signal,
    }
  )

  if (!(response.data instanceof Blob)) {
    throw new Error('Invalid resume download response.')
  }

  return response.data
}


// ==========================================
// Delete Resume
// DELETE /api/resumes/:id/
// ==========================================

export async function deleteResume(id, { signal } = {}) {
  validateResumeId(id)

  await api.delete(
    `/resumes/${id}/`,
    { signal }
  )

  return true
}


// ==========================================
// Set Primary Resume
// PATCH /api/resumes/:id/set-primary/
// ==========================================

export async function setPrimaryResume(id, { signal } = {}) {
  validateResumeId(id)

  const response = await api.patch(
    `/resumes/${id}/set-primary/`,
    {},
    { signal }
  )

  return validateResume(
    response.data,
    'Invalid primary resume update response.'
  )
}
