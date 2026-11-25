
import { useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  LoaderCircle,
  Save,
  X,
} from 'lucide-react'

import { updateCandidateProfile } from '@/services/candidateService'

const FIELDS = [
  {
    name: 'first_name',
    label: 'First Name',
    required: true,
    maxLength: 150,
  },
  {
    name: 'last_name',
    label: 'Last Name',
    required: true,
    maxLength: 150,
  },
  {
    name: 'headline',
    label: 'Professional Headline',
    maxLength: 220,
    placeholder: 'e.g. Java Backend Developer | REST APIs',
    fullWidth: true,
  },
  {
    name: 'location',
    label: 'Location',
    maxLength: 150,
    placeholder: 'e.g. Pune, Maharashtra',
  },
  {
    name: 'phone',
    label: 'Phone Number',
    maxLength: 15,
    placeholder: 'e.g. 9876543210',
  },
  {
    name: 'education',
    label: 'Education',
    maxLength: 255,
    placeholder: 'e.g. B.Tech in Computer Science',
    fullWidth: true,
  },
  {
    name: 'experience_years',
    label: 'Experience (Years)',
    type: 'number',
    min: 0,
    max: 999.9,
    step: 0.1,
  },
  {
    name: 'linkedin_url',
    label: 'LinkedIn URL',
    type: 'url',
    placeholder: 'https://www.linkedin.com/in/username',
    fullWidth: true,
  },
  {
    name: 'github_url',
    label: 'GitHub URL',
    type: 'url',
    placeholder: 'https://github.com/username',
    fullWidth: true,
  },
  {
    name: 'portfolio_url',
    label: 'Portfolio URL',
    type: 'url',
    placeholder: 'https://yourportfolio.com',
    fullWidth: true,
  },
]

function getInitialForm(profile) {
  return {
    first_name: profile?.first_name ?? '',
    last_name: profile?.last_name ?? '',
    headline: profile?.headline ?? '',
    location: profile?.location ?? '',
    phone: profile?.phone ?? '',
    education: profile?.education ?? '',
    experience_years: profile?.experience_years ?? '0',
    linkedin_url: profile?.linkedin_url ?? '',
    github_url: profile?.github_url ?? '',
    portfolio_url: profile?.portfolio_url ?? '',
    bio: profile?.bio ?? '',
  }
}

function getApiErrors(error) {
  const data = error?.response?.data

  if (!data || typeof data !== 'object') {
    return {
      general: 'Unable to save your profile. Please try again.',
      fields: {},
    }
  }

  const fields = {}

  for (const [key, value] of Object.entries(data)) {
    if (key === 'detail' || key === 'non_field_errors') {
      continue
    }

    fields[key] = Array.isArray(value)
      ? value.join(' ')
      : String(value)
  }

  return {
    general:
      data.detail ||
      data.non_field_errors?.join?.(' ') ||
      (Object.keys(fields).length
        ? 'Please correct the highlighted fields.'
        : 'Unable to save your profile.'),
    fields,
  }
}

export default function EditProfileModal({
  profile,
  onClose,
  onSaved,
}) {
  const [form, setForm] = useState(() =>
    getInitialForm(profile)
  )
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))

    setFieldErrors((previous) => {
      if (!previous[name]) return previous

      const updated = { ...previous }
      delete updated[name]
      return updated
    })
  }

  function handleClose() {
    if (isSaving) return
    onClose()
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (isSaving) return

    setError('')
    setFieldErrors({})

    const payload = {
      ...form,
      first_name: form.first_name.trim(),
      last_name: form.last_name.trim(),
      headline: form.headline.trim(),
      location: form.location.trim(),
      phone: form.phone.trim(),
      education: form.education.trim(),
      bio: form.bio.trim(),
      linkedin_url: form.linkedin_url.trim(),
      github_url: form.github_url.trim(),
      portfolio_url: form.portfolio_url.trim(),
    }

    if (!payload.first_name || !payload.last_name) {
      setError('First name and last name are required.')
      return
    }

    const years = Number(payload.experience_years)

    if (
      payload.experience_years === '' ||
      !Number.isFinite(years) ||
      years < 0 ||
      years > 999.9
    ) {
      setFieldErrors({
        experience_years:
          'Enter a valid experience between 0 and 999.9 years.',
      })
      return
    }

    payload.experience_years = years

    setIsSaving(true)

    try {
      const updatedProfile = await updateCandidateProfile(
        payload
      )

      onSaved(updatedProfile)
    } catch (requestError) {
      const errors = getApiErrors(requestError)

      setError(errors.general)
      setFieldErrors(errors.fields)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-6"
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-profile-title"
        className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-7">
          <div>
            <h2
              id="edit-profile-title"
              className="text-xl font-bold text-slate-900"
            >
              Edit Professional Profile
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Keep your professional information up to date.
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={isSaving}
            aria-label="Close edit profile"
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        <form
          id="edit-profile-form"
          onSubmit={handleSubmit}
          className="min-h-0 flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-7"
        >
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
            >
              <AlertCircle
                size={18}
                className="mt-0.5 shrink-0"
              />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {FIELDS.map((field) => (
              <div
                key={field.name}
                className={
                  field.fullWidth ? 'sm:col-span-2' : ''
                }
              >
                <label
                  htmlFor={`profile-${field.name}`}
                  className="mb-1.5 block text-sm font-semibold text-slate-700"
                >
                  {field.label}
                  {field.required && (
                    <span className="ml-1 text-red-500">*</span>
                  )}
                </label>

                <input
                  id={`profile-${field.name}`}
                  name={field.name}
                  type={field.type || 'text'}
                  value={form[field.name]}
                  onChange={handleChange}
                  required={field.required}
                  maxLength={field.maxLength}
                  min={field.min}
                  max={field.max}
                  step={field.step}
                  placeholder={field.placeholder}
                  disabled={isSaving}
                  aria-invalid={Boolean(
                    fieldErrors[field.name]
                  )}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100 disabled:bg-slate-50"
                />

                {fieldErrors[field.name] && (
                  <p className="mt-1 text-xs text-red-600">
                    {fieldErrors[field.name]}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div>
            <label
              htmlFor="profile-bio"
              className="mb-1.5 block text-sm font-semibold text-slate-700"
            >
              About / Professional Summary
            </label>

            <textarea
              id="profile-bio"
              name="bio"
              value={form.bio}
              onChange={handleChange}
              rows={5}
              disabled={isSaving}
              placeholder="Write about your skills, projects and career goals..."
              className="w-full resize-y rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100 disabled:bg-slate-50"
            />

            {fieldErrors.bio && (
              <p className="mt-1 text-xs text-red-600">
                {fieldErrors.bio}
              </p>
            )}
          </div>
        </form>

        <div className="flex items-center justify-between gap-3 border-t border-slate-100 bg-slate-50 px-5 py-4 sm:px-7">
          <p className="hidden items-center gap-1.5 text-xs text-slate-500 sm:flex">
            <CheckCircle2 size={15} />
            Changes will be saved securely.
          </p>

          <div className="ml-auto flex gap-3">
            <button
              type="button"
              onClick={handleClose}
              disabled={isSaving}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              form="edit-profile-form"
              disabled={isSaving}
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSaving ? (
                <LoaderCircle
                  size={17}
                  className="animate-spin"
                />
              ) : (
                <Save size={17} />
              )}

              {isSaving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
