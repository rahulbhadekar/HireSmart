
import api from '@/services/api'

// ==========================================
// Step 251 - Candidate Settings Service
// ==========================================

const BASE_URL = '/candidates/settings/'

const VALID_THEMES = ['LIGHT', 'DARK', 'SYSTEM']

// ==========================================
// Response Validation
// ==========================================

function validateAccount(account) {
  if (
    !account ||
    !Number.isSafeInteger(account.id) ||
    typeof account.username !== 'string' ||
    typeof account.email !== 'string' ||
    account.role !== 'CANDIDATE'
  ) {
    throw new Error('Invalid account settings response.')
  }

  return account
}

function validateSettings(settings) {
  if (
    !settings ||
    typeof settings.application_notifications !== 'boolean' ||
    typeof settings.resume_analysis_notifications !== 'boolean' ||
    typeof settings.job_recommendation_notifications !== 'boolean' ||
    typeof settings.profile_visibility !== 'boolean' ||
    !VALID_THEMES.includes(settings.theme)
  ) {
    throw new Error('Invalid candidate settings response.')
  }

  return settings
}

function validateSecurityResponse(data) {
  if (!data || data.requires_login !== true) {
    throw new Error('Invalid account security response.')
  }

  return data
}

// ==========================================
// Get Complete Candidate Settings
// ==========================================

export async function getCandidateSettings({ signal } = {}) {
  const { data } = await api.get(BASE_URL, {
    signal,
  })

  validateAccount(data?.account)
  validateSettings(data?.settings)

  return data
}

// ==========================================
// Update Account Settings
// ==========================================

export async function updateAccountSettings(
  account,
  { signal } = {},
) {
  const payload = {}

  for (const field of [
    'username',
    'first_name',
    'last_name',
  ]) {
    if (Object.hasOwn(account, field)) {
      if (
        typeof account[field] !== 'string' ||
        !account[field].trim()
      ) {
        throw new Error(`Invalid ${field}.`)
      }

      payload[field] = account[field].trim()
    }
  }

  if (!Object.keys(payload).length) {
    throw new Error('No account changes provided.')
  }

  const { data } = await api.patch(
    `${BASE_URL}account/`,
    payload,
    { signal },
  )

  validateAccount(data?.account)

  return data
}

// ==========================================
// Change Account Password
// ==========================================

export async function changePassword(
  passwords,
  { signal } = {},
) {
  const {
    current_password,
    new_password,
    confirm_password,
  } = passwords

  if (
    [current_password, new_password, confirm_password]
      .some(value => typeof value !== 'string' || !value)
  ) {
    throw new Error('All password fields are required.')
  }

  if (new_password !== confirm_password) {
    throw new Error('Passwords do not match.')
  }

  if (current_password === new_password) {
    throw new Error(
      'New password must be different from the current password.',
    )
  }

  const { data } = await api.post(
    `${BASE_URL}change-password/`,
    {
      current_password,
      new_password,
      confirm_password,
    },
    { signal },
  )

  return validateSecurityResponse(data)
}

// ==========================================
// Update Notification Preferences
// ==========================================

export async function updateNotificationPreferences(
  preferences,
  { signal } = {},
) {
  const payload = {}

  const fields = [
    'application_notifications',
    'resume_analysis_notifications',
    'job_recommendation_notifications',
  ]

  for (const field of fields) {
    if (Object.hasOwn(preferences, field)) {
      if (typeof preferences[field] !== 'boolean') {
        throw new Error(`Invalid ${field} preference.`)
      }

      payload[field] = preferences[field]
    }
  }

  if (!Object.keys(payload).length) {
    throw new Error('No notification changes provided.')
  }

  const { data } = await api.patch(
    `${BASE_URL}notifications/`,
    payload,
    { signal },
  )

  validateSettings(data?.settings)

  return data
}

// ==========================================
// Update Appearance Settings
// ==========================================

export async function updateAppearanceSettings(
  theme,
  { signal } = {},
) {
  if (!VALID_THEMES.includes(theme)) {
    throw new Error('Invalid theme preference.')
  }

  const { data } = await api.patch(
    `${BASE_URL}appearance/`,
    { theme },
    { signal },
  )

  validateSettings(data?.settings)

  return data
}

// ==========================================
// Deactivate Candidate Account
// ==========================================

export async function deactivateAccount(
  confirmation,
  { signal } = {},
) {
  const {
    password,
    confirm_deactivation,
  } = confirmation

  if (typeof password !== 'string' || !password) {
    throw new Error('Password is required.')
  }

  if (confirm_deactivation !== true) {
    throw new Error(
      'Account deactivation must be confirmed.',
    )
  }

  const { data } = await api.post(
    `${BASE_URL}deactivate/`,
    {
      password,
      confirm_deactivation,
    },
    { signal },
  )

  validateSecurityResponse(data)

  if (data.is_active !== false) {
    throw new Error('Invalid account deactivation response.')
  }

  return data
}
