
import { useEffect, useState } from 'react'

import {
  AlertCircle,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  LoaderCircle,
  Pencil,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  X,
} from 'lucide-react'

import {
  getCandidateExperiences,
  addCandidateExperience,
  updateCandidateExperience,
  deleteCandidateExperience,
} from '@/services/experienceService'


const EMPTY_FORM = {
  company_name: '',
  job_title: '',
  employment_type: '',
  location: '',
  start_date: '',
  end_date: '',
  is_current: false,
  description: '',
}

const EMPLOYMENT_TYPES = [
  { value: 'FULL_TIME', label: 'Full-time' },
  { value: 'PART_TIME', label: 'Part-time' },
  { value: 'INTERNSHIP', label: 'Internship' },
  { value: 'CONTRACT', label: 'Contract' },
  { value: 'FREELANCE', label: 'Freelance' },
  { value: 'SELF_EMPLOYED', label: 'Self-employed' },
  { value: 'APPRENTICESHIP', label: 'Apprenticeship' },
]


function getErrorMessage(error) {
  const data = error?.response?.data

  if (typeof data?.detail === 'string') {
    return data.detail
  }

  if (data && typeof data === 'object') {
    for (const value of Object.values(data)) {
      if (Array.isArray(value) && value.length > 0) {
        return String(value[0])
      }

      if (typeof value === 'string') {
        return value
      }
    }
  }

  return error?.message || 'Something went wrong.'
}


function validateForm(form) {
  if (!form.company_name.trim()) {
    return 'Company name is required.'
  }

  if (!form.job_title.trim()) {
    return 'Job title is required.'
  }

  if (!form.start_date) {
    return 'Start date is required.'
  }

  if (!form.is_current && form.end_date) {
    if (form.end_date < form.start_date) {
      return 'End date cannot be earlier than start date.'
    }
  }

  return ''
}


function buildPayload(form) {
  return {
    company_name: form.company_name.trim(),
    job_title: form.job_title.trim(),
    employment_type: form.employment_type,
    location: form.location.trim(),
    start_date: form.start_date,
    end_date: form.is_current
      ? null
      : form.end_date || null,
    is_current: form.is_current,
    description: form.description.trim(),
  }
}


function formatDate(value) {
  if (!value) return 'Present'

  const [year, month, day] = value.split('-')

  if (!year || !month || !day) return value

  const date = new Date(
    Number(year),
    Number(month) - 1,
    Number(day)
  )

  return date.toLocaleDateString('en-IN', {
    month: 'short',
    year: 'numeric',
  })
}


function getEmploymentLabel(value) {
  return (
    EMPLOYMENT_TYPES.find((item) => item.value === value)
      ?.label || value
  )
}


function ExperienceField({
  label,
  name,
  value,
  onChange,
  required = false,
  type = 'text',
  placeholder = '',
  disabled = false,
}) {
  return (
    <div>
      <label
        htmlFor={`experience-${name}`}
        className="mb-2 block text-sm font-semibold text-slate-700"
      >
        {label}
        {required && (
          <span className="ml-1 text-red-500">*</span>
        )}
      </label>

      <input
        id={`experience-${name}`}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500 disabled:opacity-50"
      />
    </div>
  )
}


export default function CandidateExperience() {
  const [experiences, setExperiences] = useState([])
  const [form, setForm] = useState({ ...EMPTY_FORM })
  const [editingId, setEditingId] = useState(null)

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState(null)

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  const busy = saving || deletingId !== null

  useEffect(() => {
    const controller = new AbortController()

    async function loadExperiences() {
      try {
        const data = await getCandidateExperiences({
          signal: controller.signal,
        })

        if (controller.signal.aborted) return

        setExperiences(data)
        setError('')
      } catch (requestError) {
        if (controller.signal.aborted) return

        setError(getErrorMessage(requestError))
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadExperiences()

    return () => controller.abort()
  }, [reloadKey])


  function handleChange(event) {
    const { name, value, type, checked } = event.target

    setForm((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value,
      ...(name === 'is_current' && checked
        ? { end_date: '' }
        : {}),
    }))
  }


  function resetForm() {
    setForm({ ...EMPTY_FORM })
    setEditingId(null)
  }


  function handleEdit(experience) {
    if (busy) return

    setEditingId(experience.id)

    setForm({
      company_name: experience.company_name || '',
      job_title: experience.job_title || '',
      employment_type: experience.employment_type || '',
      location: experience.location || '',
      start_date: experience.start_date || '',
      end_date: experience.end_date || '',
      is_current: Boolean(experience.is_current),
      description: experience.description || '',
    })

    setError('')
    setSuccess('')

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }


  async function handleSubmit(event) {
    event.preventDefault()

    if (busy || loading) return

    const validationError = validateForm(form)

    if (validationError) {
      setError(validationError)
      setSuccess('')
      return
    }

    setSaving(true)
    setError('')
    setSuccess('')

    try {
      const payload = buildPayload(form)

      if (editingId !== null) {
        const updated = await updateCandidateExperience(
          editingId,
          payload
        )

        setExperiences((previous) =>
          previous.map((item) =>
            item.id === editingId ? updated : item
          )
        )

        setSuccess('Experience updated successfully.')
      } else {
        const created = await addCandidateExperience(payload)

        setExperiences((previous) => [
          created,
          ...previous,
        ])

        setSuccess('Experience added successfully.')
      }

      resetForm()
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setSaving(false)
    }
  }


  async function handleDelete(id) {
    if (busy) return

    const confirmed = window.confirm(
      'Are you sure you want to delete this experience record?'
    )

    if (!confirmed) return

    setDeletingId(id)
    setError('')
    setSuccess('')

    try {
      await deleteCandidateExperience(id)

      setExperiences((previous) =>
        previous.filter((item) => item.id !== id)
      )

      if (editingId === id) {
        resetForm()
      }

      setSuccess('Experience deleted successfully.')
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setDeletingId(null)
    }
  }


  function handleRefresh() {
    if (loading || busy) return

    setLoading(true)
    setError('')
    setSuccess('')
    setReloadKey((previous) => previous + 1)
  }


  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 pb-8">

      {/* Page Heading */}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-violet-600">
            Candidate Workspace
          </p>

          <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
            My Experience
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage your professional experience and employment history.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={loading || busy}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={loading ? 'animate-spin' : ''}
          />
          Refresh
        </button>
      </div>

      {/* Alerts */}

      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
        >
          <CheckCircle2 size={18} />
          <span>{success}</span>
        </div>
      )}

      {/* Add / Edit Experience Form */}

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
            <BriefcaseBusiness size={22} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {editingId !== null
                ? 'Edit Experience'
                : 'Add Experience'}
            </h2>

            <p className="text-sm text-slate-500">
              Enter your professional experience details.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-6 space-y-5"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <ExperienceField
              label="Company Name"
              name="company_name"
              value={form.company_name}
              onChange={handleChange}
              placeholder="e.g. Tech Solutions Pvt Ltd"
              required
              disabled={busy}
            />

            <ExperienceField
              label="Job Title"
              name="job_title"
              value={form.job_title}
              onChange={handleChange}
              placeholder="e.g. Backend Developer Intern"
              required
              disabled={busy}
            />

            <div>
              <label
                htmlFor="experience-employment_type"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Employment Type
              </label>

              <select
                id="experience-employment_type"
                name="employment_type"
                value={form.employment_type}
                onChange={handleChange}
                disabled={busy}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500 disabled:opacity-50"
              >
                <option value="">Select employment type</option>

                {EMPLOYMENT_TYPES.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            <ExperienceField
              label="Location"
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="e.g. Pune, Maharashtra"
              disabled={busy}
            />

            <ExperienceField
              label="Start Date"
              name="start_date"
              type="date"
              value={form.start_date}
              onChange={handleChange}
              required
              disabled={busy}
            />

            <ExperienceField
              label="End Date"
              name="end_date"
              type="date"
              value={form.end_date}
              onChange={handleChange}
              disabled={busy || form.is_current}
            />
          </div>

          <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-slate-700">
            <input
              type="checkbox"
              name="is_current"
              checked={form.is_current}
              onChange={handleChange}
              disabled={busy}
              className="h-4 w-4 rounded border-slate-300 accent-violet-600"
            />
            I currently work here
          </label>

          <div>
            <label
              htmlFor="experience-description"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Description
            </label>

            <textarea
              id="experience-description"
              name="description"
              rows={4}
              value={form.description}
              onChange={handleChange}
              disabled={busy}
              placeholder="Describe your responsibilities, technologies and achievements..."
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500 disabled:opacity-50"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={loading || busy}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-50"
            >
              {saving ? (
                <LoaderCircle
                  size={17}
                  className="animate-spin"
                />
              ) : editingId !== null ? (
                <Save size={17} />
              ) : (
                <Plus size={17} />
              )}

              {saving
                ? 'Saving...'
                : editingId !== null
                  ? 'Save Changes'
                  : 'Add Experience'}
            </button>

            {editingId !== null && (
              <button
                type="button"
                onClick={resetForm}
                disabled={busy}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                <X size={17} />
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </section>

      {/* Experience Records */}

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Experience History
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Your professional work experience.
            </p>
          </div>

          <span className="rounded-full bg-violet-50 px-3 py-1 text-sm font-bold text-violet-700">
            {experiences.length} Records
          </span>
        </div>

        {loading ? (
          <div className="mt-8 flex items-center justify-center gap-3 py-12 text-slate-500">
            <LoaderCircle
              size={20}
              className="animate-spin"
            />
            Loading experience...
          </div>
        ) : experiences.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-10 text-center">
            <BriefcaseBusiness
              size={32}
              className="mx-auto text-slate-400"
            />

            <h3 className="mt-3 font-semibold text-slate-800">
              No experience records yet
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Add your first experience to showcase your professional journey.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {experiences.map((experience) => (
              <article
                key={experience.id}
                className="rounded-xl border border-slate-200 p-5 transition hover:border-violet-200"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
                      <BriefcaseBusiness size={20} />
                    </div>

                    <div>
                      <h3 className="font-bold text-slate-900">
                        {experience.job_title}
                      </h3>

                      <p className="mt-1 text-sm font-medium text-violet-600">
                        {experience.company_name}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleEdit(experience)}
                      disabled={busy}
                      aria-label={`Edit ${experience.job_title}`}
                      className="rounded-lg p-2 text-slate-400 hover:bg-violet-50 hover:text-violet-600 disabled:opacity-50"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(experience.id)}
                      disabled={busy}
                      aria-label={`Delete ${experience.job_title}`}
                      className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                    >
                      {deletingId === experience.id ? (
                        <LoaderCircle
                          size={17}
                          className="animate-spin"
                        />
                      ) : (
                        <Trash2 size={17} />
                      )}
                    </button>
                  </div>
                </div>

                <div className="mt-4 space-y-2 text-sm text-slate-600">
                  {experience.employment_type && (
                    <p>
                      <span className="font-semibold">
                        Employment:
                      </span>{' '}
                      {getEmploymentLabel(experience.employment_type)}
                    </p>
                  )}

                  {experience.location && (
                    <p>
                      <span className="font-semibold">
                        Location:
                      </span>{' '}
                      {experience.location}
                    </p>
                  )}

                  <p className="flex items-center gap-2">
                    <CalendarDays size={16} />
                    {formatDate(experience.start_date)}
                    {' - '}
                    {experience.is_current
                      ? 'Present'
                      : experience.end_date
                        ? formatDate(experience.end_date)
                        : 'Not specified'}
                  </p>

                  {experience.is_current && (
                    <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                      Currently Working
                    </span>
                  )}

                  {experience.description && (
                    <p className="whitespace-pre-wrap pt-2 text-slate-500">
                      {experience.description}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
