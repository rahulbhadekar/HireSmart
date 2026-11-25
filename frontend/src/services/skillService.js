
import api from '@/services/api'

// ==========================================
// Response Validation Helpers
// ==========================================

function validateSkillList(data, message) {
  // Supports both standard DRF lists and
  // paginated DRF responses.
  const skills = Array.isArray(data)
    ? data
    : data?.results

  if (!Array.isArray(skills)) {
    throw new Error(message)
  }

  return skills
}

function validateSkill(data, message) {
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

// ==========================================
// Master Skills - GET
// ==========================================

export async function getMasterSkills({
  signal,
} = {}) {
  const response = await api.get(
    '/skills/',
    { signal }
  )

  return validateSkillList(
    response.data,
    'Invalid master skills response.'
  )
}

// ==========================================
// Candidate Skills - GET
// ==========================================

export async function getCandidateSkills({
  signal,
} = {}) {
  const response = await api.get(
    '/candidates/skills/',
    { signal }
  )

  return validateSkillList(
    response.data,
    'Invalid candidate skills response.'
  )
}

// ==========================================
// Candidate Skills - POST
// ==========================================

export async function addCandidateSkill(
  skillData,
  { signal } = {}
) {
  if (
    !skillData ||
    !Number.isInteger(Number(skillData.skill)) ||
    Number(skillData.skill) <= 0
  ) {
    throw new Error(
      'A valid skill ID is required.'
    )
  }

  const response = await api.post(
    '/candidates/skills/',
    skillData,
    { signal }
  )

  return validateSkill(
    response.data,
    'Invalid candidate skill creation response.'
  )
}

// ==========================================
// Candidate Skills - PATCH
// ==========================================

export async function updateCandidateSkill(
  id,
  skillData,
  { signal } = {}
) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error(
      'A valid candidate skill ID is required.'
    )
  }

  if (
    !skillData ||
    typeof skillData !== 'object' ||
    Array.isArray(skillData) ||
    !Object.hasOwn(skillData, 'proficiency')
  ) {
    throw new Error(
      'A valid proficiency value is required.'
    )
  }

  const response = await api.patch(
    `/candidates/skills/${id}/`,
    {
      proficiency: skillData.proficiency,
    },
    { signal }
  )

  return validateSkill(
    response.data,
    'Invalid candidate skill update response.'
  )
}

// ==========================================
// Candidate Skills - DELETE
// ==========================================

export async function deleteCandidateSkill(
  id,
  { signal } = {}
) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error(
      'A valid candidate skill ID is required.'
    )
  }

  await api.delete(
    `/candidates/skills/${id}/`,
    { signal }
  )

  return true
}
