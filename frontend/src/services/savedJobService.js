
import api from '@/services/api'


// ==========================================
// Saved Job Validation Helpers
// ==========================================

function validateJobId(id) {
  const parsedId = Number(id)

  if (
    !Number.isSafeInteger(parsedId) ||
    parsedId <= 0
  ) {
    throw new Error('A valid job ID is required.')
  }

  return parsedId
}


function validateSavedJob(data, message) {
  if (
    !data ||
    typeof data !== 'object' ||
    Array.isArray(data) ||
    !Number.isInteger(data.id) ||
    !Number.isInteger(data.job_id)
  ) {
    throw new Error(message)
  }

  return data
}


// ==========================================
// Get Candidate Saved Jobs
// GET /api/candidates/saved-jobs/
// ==========================================

export async function getSavedJobs({ signal } = {}) {
  const response = await api.get(
    '/candidates/saved-jobs/',
    { signal }
  )

  const data = response.data

  if (
    !data ||
    typeof data !== 'object' ||
    !Array.isArray(data.saved_jobs)
  ) {
    throw new Error('Invalid saved jobs list response.')
  }

  return {
    message: data.message,
    count: data.saved_jobs.length,
    saved_jobs: data.saved_jobs.map((item) =>
      validateSavedJob(
        item,
        'Invalid saved job in API response.'
      )
    ),
  }
}


// ==========================================
// Save Job
// POST /api/candidates/saved-jobs/
// ==========================================

export async function saveJob(jobId, { signal } = {}) {
  const parsedId = validateJobId(jobId)

  const response = await api.post(
    '/candidates/saved-jobs/',
    {
      job_id: parsedId,
    },
    { signal }
  )

  if (
    !response.data ||
    !response.data.saved_job
  ) {
    throw new Error('Invalid save job response.')
  }

  return {
    message: response.data.message,
    saved_job: validateSavedJob(
      response.data.saved_job,
      'Invalid saved job response.'
    ),
  }
}


// ==========================================
// Unsave Job
// DELETE /api/candidates/saved-jobs/:jobId/
// ==========================================

export async function unsaveJob(jobId, { signal } = {}) {
  const parsedId = validateJobId(jobId)

  const response = await api.delete(
    `/candidates/saved-jobs/${parsedId}/`,
    { signal }
  )

  return {
    message:
      response.data?.message ||
      'Job removed from saved jobs successfully.',
  }
}
