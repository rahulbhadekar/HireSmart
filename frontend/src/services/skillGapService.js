
import api from '@/services/api'

export async function getSkillGapAnalysis({ signal } = {}) {
  const response = await api.get('/resumes/skill-gap/', {
    signal,
  })

  const data = response.data

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error('Invalid skill gap API response.')
  }

  const skillGap = data.skill_gap

  if (
    !skillGap ||
    typeof skillGap !== 'object' ||
    Array.isArray(skillGap)
  ) {
    throw new Error('Skill gap analysis data is missing.')
  }

  if (!Array.isArray(skillGap.recommendations)) {
    throw new Error('Invalid learning recommendations response.')
  }

  return data
}

