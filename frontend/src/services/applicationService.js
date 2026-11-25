
import api from '@/services/api'

// ==========================================
// Application Status Constants
// ==========================================

const VALID_STATUSES = [
  'ALL',
  'APPLIED',
  'REVIEWING',
  'SHORTLISTED',
  'REJECTED',
  'HIRED',
]

// ==========================================
// Validate Application Status
// ==========================================

function validateStatus(status) {
  const normalizedStatus = String(status)
    .trim()
    .toUpperCase()

  if (!VALID_STATUSES.includes(normalizedStatus)) {
    throw new Error('Invalid application status.')
  }

  return normalizedStatus
}

// ==========================================
// Validate Application Data
// ==========================================

function validateApplication(application) {
  if (
    !application ||
    typeof application !== 'object' ||
    Array.isArray(application) ||
    !Number.isInteger(application.id) ||
    !Number.isInteger(application.job_id)
  ) {
    throw new Error('Invalid application data.')
  }

  return application
}

// ==========================================
// Validate Application Summary
// ==========================================

function validateSummary(summary) {
  if (
    !summary ||
    typeof summary !== 'object' ||
    Array.isArray(summary)
  ) {
    throw new Error('Invalid application summary.')
  }

  const keys = [
    'total',
    'applied',
    'reviewing',
    'shortlisted',
    'rejected',
    'hired',
  ]

  for (const key of keys) {
    if (
      !Number.isInteger(summary[key]) ||
      summary[key] < 0
    ) {
      throw new Error(
        `Invalid application summary field: ${key}`
      )
    }
  }

  return summary
}

// ==========================================
// Get Candidate My Applications Dashboard
// Step 249 - My Applications
// ==========================================

export async function getMyApplications({
  status = 'ALL',
  signal,
} = {}) {
  const normalizedStatus = validateStatus(status)

  const params = {}

  if (normalizedStatus !== 'ALL') {
    params.status = normalizedStatus
  }

  const response = await api.get(
    '/applications/my-applications/dashboard/',
    {
      params,
      signal,
    }
  )

  const data = response.data

  // ========================================
  // Validate API Response
  // ========================================

  if (
    !data ||
    typeof data !== 'object' ||
    !Array.isArray(data.applications)
  ) {
    throw new Error(
      'Invalid applications dashboard response.'
    )
  }

  const applications = data.applications.map(
    validateApplication
  )

  const summary = validateSummary(data.summary)

  // ========================================
  // Return Validated Data
  // ========================================

  return {
    message: data.message,
    count: applications.length,
    summary,
    applications,
  }
}

// ==========================================
// Apply for a Job
// ==========================================

export async function applyForJob(
  jobId,
  {
    coverLetter = '',
    signal,
  } = {}
) {

  const id = Number(jobId)

  if (
    !Number.isSafeInteger(id) ||
    id <= 0
  ) {
    throw new Error('Invalid job ID.')
  }

  if (
    typeof coverLetter !== 'string' ||
    coverLetter.length > 5000
  ) {
    throw new Error('Invalid cover letter.')
  }

  const response = await api.post(
    '/applications/apply/',
    {
      job: id,
      cover_letter: coverLetter.trim(),
    },
    {
      signal,
    }
  )

  if (
    !response.data ||
    !Number.isSafeInteger(response.data.id)
  ) {
    throw new Error(
      'Invalid application response.'
    )
  }

  return response.data
}