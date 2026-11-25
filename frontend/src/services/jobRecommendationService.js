
import api from '@/services/api'

const DEFAULT_MIN_SCORE = 30
const DEFAULT_LIMIT = 10

export async function getJobRecommendations(
  resumeId,
  {
    minScore = DEFAULT_MIN_SCORE,
    limit = DEFAULT_LIMIT,
    signal,
  } = {}
) {
  const parsedResumeId = Number(resumeId)
  const parsedMinScore = Number(minScore)
  const parsedLimit = Number(limit)

  if (
    !Number.isInteger(parsedResumeId) ||
    parsedResumeId <= 0
  ) {
    throw new Error('Please select a valid resume.')
  }

  if (
    !Number.isFinite(parsedMinScore) ||
    parsedMinScore < 0 ||
    parsedMinScore > 100
  ) {
    throw new Error(
      'Minimum match score must be between 0 and 100.'
    )
  }

  if (
    !Number.isInteger(parsedLimit) ||
    parsedLimit < 1 ||
    parsedLimit > 50
  ) {
    throw new Error(
      'Recommendation limit must be between 1 and 50.'
    )
  }

  const response = await api.get(
    `/resumes/${parsedResumeId}/recommended-jobs/`,
    {
      params: {
        min_score: parsedMinScore,
        limit: parsedLimit,
      },
      signal,
    }
  )

  const data = response.data

  if (
    !data ||
    typeof data !== 'object' ||
    Array.isArray(data)
  ) {
    throw new Error('Invalid recommendation API response.')
  }

  if (!Array.isArray(data.recommendations)) {
    throw new Error('Job recommendations data is missing.')
  }

  return data
}
