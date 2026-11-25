
import api from '@/services/api'

// ==========================================
// Candidate Resume Improvement Service
// Step 247
// ==========================================

export async function getResumeImprovementSuggestions(
  resumeId,
  { signal } = {}
) {
  const parsedResumeId = Number(resumeId)

  // Validate resume ID
  if (
    !Number.isInteger(parsedResumeId) ||
    parsedResumeId <= 0
  ) {
    throw new Error('Please select a valid resume.')
  }

  // Fetch improvement suggestions
  const response = await api.get(
    `/resumes/${parsedResumeId}/improvement-suggestions/`,
    { signal }
  )

  const data = response.data

  // Validate API response
  if (
    !data ||
    typeof data !== 'object' ||
    Array.isArray(data)
  ) {
    throw new Error(
      'Invalid resume improvement API response.'
    )
  }

  // Validate improvement report
  if (
    !data.improvement_report ||
    typeof data.improvement_report !== 'object' ||
    Array.isArray(data.improvement_report)
  ) {
    throw new Error(
      'Resume improvement report is missing or invalid.'
    )
  }

  return data
}
