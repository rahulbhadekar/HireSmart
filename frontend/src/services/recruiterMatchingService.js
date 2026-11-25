
import api from '@/services/api'


// ==========================================
// AI Candidate Matching API Service
// Step 259.17
// ==========================================

const MATCHING_ENDPOINT = '/recruiters/matching/jobs/'


// ==========================================
// Supported Candidate Groups
// ==========================================

const CANDIDATE_GROUPS = [
  'complete',
  'partial',
  'insufficient',
  'not_applicable',
  'restricted',
]


// ==========================================
// Supported Evaluation Statuses
// ==========================================

const EVALUATION_STATUSES = [
  'COMPLETE_EVALUATION',
  'PARTIAL_EVALUATION',
  'INSUFFICIENT_DATA',
  'NO_APPLICABLE_COMPONENTS',
  'ACCESS_RESTRICTED',
]


// ==========================================
// Validation Helpers
// ==========================================

function isObject(value) {

  return (
    value !== null &&
    typeof value === 'object' &&
    !Array.isArray(value)
  )

}


function isValidId(value) {

  return (
    Number.isSafeInteger(value) &&
    value > 0
  )

}


function validateId(value, fieldName) {

  const id =
    typeof value === 'string' &&
    /^[1-9]\d*$/.test(value)
      ? Number(value)
      : value

  if (!isValidId(id)) {

    throw new Error(
      `Invalid ${fieldName}.`
    )

  }

  return id

}


function isValidScore(value) {

  return (
    value === null ||
    (
      typeof value === 'number' &&
      Number.isFinite(value) &&
      value >= 0 &&
      value <= 100
    )
  )

}


function isValidCount(value) {

  return (
    Number.isSafeInteger(value) &&
    value >= 0
  )

}


// ==========================================
// Validate Individual Candidate Result
// ==========================================

function validateCandidateResult(candidate) {

  if (
    !isObject(candidate) ||
    !isValidId(candidate.candidate_id) ||
    !isValidId(candidate.application_id) ||
    !EVALUATION_STATUSES.includes(
      candidate.evaluation_status
    ) ||
    !isValidScore(candidate.overall_score) ||
    !isValidScore(
      candidate.available_evidence_score
    ) ||
    !isValidScore(candidate.evidence_coverage) ||
    (
      candidate.rank !== null &&
      !isValidId(candidate.rank)
    ) ||
    !isObject(candidate.privacy) ||
    typeof candidate.privacy.profile_access_allowed
      !== 'boolean' ||
    candidate.privacy.resume_access_allowed !== false ||
    candidate.manual_review_required !== true
  ) {

    throw new Error(
      'Invalid candidate matching response.'
    )

  }

  // Restricted candidates must not expose
  // professional matching evidence.

  if (
    candidate.evaluation_status === 'ACCESS_RESTRICTED'
  ) {

    if (
      candidate.matching !== null ||
      candidate.overall_score !== null ||
      candidate.available_evidence_score !== null ||
      candidate.evidence_coverage !== null ||
      candidate.rank !== null ||
      candidate.privacy.profile_access_allowed !== false
    ) {

      throw new Error(
        'Invalid restricted candidate response.'
      )

    }

  } else {

    if (
      !isObject(candidate.matching) ||
      candidate.privacy.profile_access_allowed !== true
    ) {

      throw new Error(
        'Invalid candidate matching evidence.'
      )

    }

  }

  // Only complete evaluations may have a rank
  // or an overall score.

  if (
    candidate.evaluation_status !== 'COMPLETE_EVALUATION' &&
    (
      candidate.rank !== null ||
      candidate.overall_score !== null
    )
  ) {

    throw new Error(
      'Invalid incomplete evaluation response.'
    )

  }

  if (
    candidate.evaluation_status === 'COMPLETE_EVALUATION' &&
    candidate.overall_score === null
  ) {

    throw new Error(
      'Complete evaluation requires an overall score.'
    )

  }

  return candidate

}


// ==========================================
// Validate Matching Jobs Response
// ==========================================

function validateJobsResponse(data) {

  if (
    !isObject(data) ||
    !Array.isArray(data.jobs) ||
    !isValidCount(data.total_jobs) ||
    data.total_jobs !== data.jobs.length
  ) {

    throw new Error(
      'Invalid matching jobs response.'
    )

  }

  for (const job of data.jobs) {

    if (
      !isObject(job) ||
      !isValidId(job.id) ||
      typeof job.title !== 'string' ||
      !isValidCount(job.total_applicants)
    ) {

      throw new Error(
        'Invalid matching job information.'
      )

    }

  }

  return data

}


// ==========================================
// Validate Matching Statistics
// ==========================================

function validateStatistics(statistics) {

  const countFields = [
    'total_applicants',
    'complete_evaluations',
    'partial_evaluations',
    'insufficient_data',
    'not_applicable',
    'restricted_profiles',
    'ranked_candidates',
    'unranked_candidates',
  ]

  if (!isObject(statistics)) {

    throw new Error(
      'Invalid matching statistics.'
    )

  }

  for (const field of countFields) {

    if (!isValidCount(statistics[field])) {

      throw new Error(
        `Invalid matching statistic: ${field}.`
      )

    }

  }

  if (
    !isValidScore(
      statistics.average_complete_score
    ) ||
    !isValidScore(
      statistics.highest_complete_score
    ) ||
    statistics.ranked_candidates +
      statistics.unranked_candidates !==
      statistics.total_applicants
  ) {

    throw new Error(
      'Invalid matching statistics response.'
    )

  }

  return statistics

}


// ==========================================
// Validate Complete Job Matching Report
// ==========================================

function validateReportResponse(data, jobId) {

  if (
    !isObject(data) ||
    data.job_id !== jobId ||
    typeof data.job_title !== 'string' ||
    !isObject(data.job_requirements) ||
    !isObject(data.candidate_groups) ||
    data.manual_review_required !== true
  ) {

    throw new Error(
      'Invalid job matching report.'
    )

  }

  validateStatistics(data.statistics)

  const groupStatuses = {
    complete: 'COMPLETE_EVALUATION',
    partial: 'PARTIAL_EVALUATION',
    insufficient: 'INSUFFICIENT_DATA',
    not_applicable: 'NO_APPLICABLE_COMPONENTS',
    restricted: 'ACCESS_RESTRICTED',
  }

  const groupCountFields = {
    complete: 'complete_evaluations',
    partial: 'partial_evaluations',
    insufficient: 'insufficient_data',
    not_applicable: 'not_applicable',
    restricted: 'restricted_profiles',
  }

  const applicationIds = new Set()

  let totalCandidates = 0

  for (const group of CANDIDATE_GROUPS) {

    const candidates = data.candidate_groups[group]

    if (!Array.isArray(candidates)) {

      throw new Error(
        `Invalid candidate group: ${group}.`
      )

    }

    if (
      candidates.length !==
      data.statistics[groupCountFields[group]]
    ) {

      throw new Error(
        'Candidate group count mismatch.'
      )

    }

    for (const candidate of candidates) {

      validateCandidateResult(candidate)

      if (
        candidate.evaluation_status !==
        groupStatuses[group]
      ) {

        throw new Error(
          'Candidate evaluation group mismatch.'
        )

      }

      if (
        group === 'complete' &&
        candidate.rank === null
      ) {

        throw new Error(
          'Missing complete evaluation rank.'
        )

      }

      if (
        applicationIds.has(candidate.application_id)
      ) {

        throw new Error(
          'Duplicate candidate application.'
        )

      }

      applicationIds.add(
        candidate.application_id
      )

    }

    totalCandidates += candidates.length

  }

  if (
    totalCandidates !==
    data.statistics.total_applicants ||
    data.statistics.ranked_candidates !==
    data.candidate_groups.complete.length
  ) {

    throw new Error(
      'Candidate matching count mismatch.'
    )

  }

  return data

}


// ==========================================
// Validate Candidate Details Response
// ==========================================

function validateDetailsResponse(
  data,
  jobId,
  candidateId
) {

  if (
    !isObject(data) ||
    data.job_id !== jobId ||
    !isObject(data.candidate) ||
    data.candidate.candidate_id !== candidateId
  ) {

    throw new Error(
      'Invalid candidate details response.'
    )

  }

  validateCandidateResult(data.candidate)

  return data

}


// ==========================================
// API 1 - Get Recruiter's Matching Jobs
// ==========================================

export async function getMatchingJobs(
  { signal } = {}
) {

  const response = await api.get(
    MATCHING_ENDPOINT,
    { signal }
  )

  return validateJobsResponse(
    response.data
  )

}


// ==========================================
// API 2 - Get Complete Job Matching Report
// ==========================================

export async function getJobMatchingReport(
  jobId,
  { signal } = {}
) {

  const validJobId = validateId(
    jobId,
    'job ID'
  )

  const response = await api.get(
    `${MATCHING_ENDPOINT}${validJobId}/`,
    { signal }
  )

  return validateReportResponse(
    response.data,
    validJobId
  )

}


// ==========================================
// API 3 - Get Individual Candidate Details
// ==========================================

export async function getCandidateMatchDetails(
  jobId,
  candidateId,
  { signal } = {}
) {

  const validJobId = validateId(
    jobId,
    'job ID'
  )

  const validCandidateId = validateId(
    candidateId,
    'candidate ID'
  )

  const response = await api.get(
    `${MATCHING_ENDPOINT}${validJobId}/candidates/${validCandidateId}/`,
    { signal }
  )

  return validateDetailsResponse(
    response.data,
    validJobId,
    validCandidateId
  )

}
