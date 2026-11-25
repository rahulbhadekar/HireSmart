
import api from '@/services/api'


// ==========================================
// Recruiter Profile API Endpoint
// ==========================================

const PROFILE_ENDPOINT = '/recruiters/profile/'


// ==========================================
// Validate Profile API Response
// ==========================================

function validateProfileResponse(data) {

  if (
    !data ||
    typeof data !== 'object' ||
    Array.isArray(data) ||
    !data.id ||
    !data.user_id ||
    data.role !== 'RECRUITER'
  ) {

    throw new Error(
      'Invalid recruiter profile response.'
    )

  }

  return data

}


// ==========================================
// GET - Retrieve Recruiter Profile
// ==========================================

export async function getRecruiterProfile(
  { signal } = {}
) {

  const response = await api.get(
    PROFILE_ENDPOINT,
    {
      signal,
    }
  )

  return validateProfileResponse(
    response.data
  )

}


// ==========================================
// PATCH - Update Recruiter Profile
// ==========================================

export async function updateRecruiterProfile(
  profileData,
  { signal } = {}
) {

  // Allow only editable profile fields

  const allowedFields = [
    'first_name',
    'last_name',
    'designation',
  ]

  const payload = {}


  // Prepare secure update payload

  for (const field of allowedFields) {

    if (
      Object.prototype.hasOwnProperty.call(
        profileData,
        field
      )
    ) {

      const value = profileData[field]

      payload[field] =
        typeof value === 'string'
          ? value.trim()
          : value

    }

  }


  // Prevent empty update requests

  if (Object.keys(payload).length === 0) {

    throw new Error(
      'No profile fields were provided for update.'
    )

  }


  // Send profile update request

  const response = await api.patch(
    PROFILE_ENDPOINT,
    payload,
    {
      signal,
    }
  )


  // Validate updated profile response

  return validateProfileResponse(
    response.data
  )

}
