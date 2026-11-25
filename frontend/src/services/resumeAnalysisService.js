
import api from '@/services/api'


// ==========================================
// Validation Helpers
// ==========================================

function validateId(id, label = 'ID') {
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


function validateAnalysis(data) {
  validateObject(data, 'Invalid resume analysis data.')

  if (!Number.isInteger(data.id)) {
    throw new Error('Resume analysis ID is missing.')
  }

  return data
}


// ==========================================
// Analyze Resume
// POST /api/resumes/:id/analyze/
// ==========================================

export async function analyzeResume(resumeId, { signal } = {}) {
  validateId(resumeId, 'resume ID')

  const response = await api.post(
    `/resumes/${resumeId}/analyze/`,
    {},
    { signal }
  )

  const data = validateObject(
    response.data,
    'Invalid resume analysis response.'
  )

  validateAnalysis(data.analysis)

  validateObject(
    data.statistics,
    'Resume analysis statistics are missing.'
  )

  return data
}


// ==========================================
// Get Analysis History
// GET /api/resumes/:id/analysis-history/
// ==========================================

export async function getResumeAnalysisHistory(
  resumeId,
  { page = 1, pageSize = 10, signal } = {}
) {
  validateId(resumeId, 'resume ID')
  validateId(page, 'page number')

  if (
    !Number.isInteger(pageSize) ||
    pageSize < 1 ||
    pageSize > 50
  ) {
    throw new Error('Page size must be between 1 and 50.')
  }

  const response = await api.get(
    `/resumes/${resumeId}/analysis-history/`,
    {
      params: {
        page,
        page_size: pageSize,
      },
      signal,
    }
  )

  const data = validateObject(
    response.data,
    'Invalid analysis history response.'
  )

  if (
    !Array.isArray(data.results) ||
    !Number.isInteger(data.count)
  ) {
    throw new Error('Invalid analysis history pagination data.')
  }

  return data
}


// ==========================================
// Get Analysis Details
// GET /api/resumes/:id/analysis-history/:analysisId/
// ==========================================

export async function getResumeAnalysisDetails(
  resumeId,
  analysisId,
  { signal } = {}
) {
  validateId(resumeId, 'resume ID')
  validateId(analysisId, 'analysis ID')

  const response = await api.get(
    `/resumes/${resumeId}/analysis-history/${analysisId}/`,
    { signal }
  )

  return validateAnalysis(response.data)
}


// ==========================================
// Delete Analysis Report
// DELETE /api/resumes/:id/analysis-history/:analysisId/
// ==========================================

export async function deleteResumeAnalysis(
  resumeId,
  analysisId,
  { signal } = {}
) {
  validateId(resumeId, 'resume ID')
  validateId(analysisId, 'analysis ID')

  await api.delete(
    `/resumes/${resumeId}/analysis-history/${analysisId}/`,
    { signal }
  )

  return true
}
