
import api from '@/services/api'


// ==========================================
// Validation Helpers
// ==========================================

function validateId(id, label) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error(`A valid ${label} is required.`)
  }
}


function validateObject(data, message) {
  if (
    !data ||
    typeof data !== 'object' ||
    Array.isArray(data)
  ) {
    throw new Error(message)
  }

  return data
}


// ==========================================
// Job Match Analysis API
// POST /api/resumes/:resumeId/analyze-job/
// ==========================================

export async function analyzeResumeForJob(
  resumeId,
  jobId,
  { signal } = {}
) {
  validateId(resumeId, 'resume ID')
  validateId(jobId, 'job ID')

  const response = await api.post(
    `/resumes/${resumeId}/analyze-job/`,
    {
      job_id: jobId,
    },
    {
      signal,
    }
  )

  const data = validateObject(
    response.data,
    'Invalid job match analysis response.'
  )

  const analysis = validateObject(
    data.analysis,
    'Job match analysis data is missing.'
  )

  if (!Number.isInteger(analysis.id)) {
    throw new Error('Analysis report ID is missing.')
  }

  validateObject(
    data.job,
    'Job details are missing from the response.'
  )

  validateObject(
    data.statistics,
    'Job analysis statistics are missing.'
  )

  if (typeof data.match_category !== 'string') {
    throw new Error('Job match category is missing.')
  }

  return data
}
