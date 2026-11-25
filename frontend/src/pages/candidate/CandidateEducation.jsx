
import { useEffect, useState } from 'react'

import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  LoaderCircle,
  Pencil,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  X,
} from 'lucide-react'

import {
  getCandidateEducations,
  addCandidateEducation,
  updateCandidateEducation,
  deleteCandidateEducation,
} from '@/services/educationService'


const EMPTY_FORM = {
  institution: '',
  degree: '',
  field_of_study: '',
  start_year: '',
  end_year: '',
  grade: '',
  description: '',
}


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
  if (!form.institution.trim()) {
    return 'Institution name is required.'
  }

  if (!form.degree.trim()) {
    return 'Degree is required.'
  }

  const startYear = Number(form.start_year)

  if (
    !Number.isInteger(startYear) ||
    startYear < 1900 ||
    startYear > 2100
  ) {
    return 'Enter a valid start year between 1900 and 2100.'
  }

  if (form.end_year !== '') {
    const endYear = Number(form.end_year)

    if (
      !Number.isInteger(endYear) ||
      endYear < 1900 ||
      endYear > 2100
    ) {
      return 'Enter a valid end year between 1900 and 2100.'
    }

    if (endYear < startYear) {
      return 'End year cannot be earlier than start year.'
    }
  }

  return ''
}


function buildPayload(form) {
  return {
    institution: form.institution.trim(),
    degree: form.degree.trim(),
    field_of_study: form.field_of_study.trim(),
    start_year: Number(form.start_year),
    end_year:
      form.end_year === ''
        ? null
        : Number(form.end_year),
    grade: form.grade.trim(),
    description: form.description.trim(),
  }
}


function EducationField({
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
        htmlFor={`education-${name}`}
        className="mb-2 block text-sm font-semibold text-slate-700"
      >
        {label}
        {required && (
          <span className="ml-1 text-red-500">*</span>
        )}
      </label>

      <input
        id={`education-${name}`}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        min={type === 'number' ? 1900 : undefined}
        max={type === 'number' ? 2100 : undefined}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500 disabled:opacity-50"
      />
    </div>
  )
}


export default function CandidateEducation() {
  const [educations, setEducations] = useState([])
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

    async function loadEducation() {
      try {
        const data = await getCandidateEducations({
          signal: controller.signal,
        })

        if (controller.signal.aborted) return

        setEducations(data)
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

    loadEducation()

    return () => controller.abort()
  }, [reloadKey])


  function handleChange(event) {
    const { name, value } = event.target

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))
  }


  function resetForm() {
    setForm({ ...EMPTY_FORM })
    setEditingId(null)
  }


  function handleEdit(education) {
    if (busy) return

    setEditingId(education.id)

    setForm({
      institution: education.institution || '',
      degree: education.degree || '',
      field_of_study: education.field_of_study || '',
      start_year: String(education.start_year ?? ''),
      end_year:
        education.end_year == null
          ? ''
          : String(education.end_year),
      grade: education.grade || '',
      description: education.description || '',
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
        const updated = await updateCandidateEducation(
          editingId,
          payload
        )

        setEducations((previous) =>
          previous.map((item) =>
            item.id === editingId ? updated : item
          )
        )

        setSuccess('Education updated successfully.')
      } else {
        const created = await addCandidateEducation(payload)

        setEducations((previous) => [
          created,
          ...previous,
        ])

        setSuccess('Education added successfully.')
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
      'Are you sure you want to delete this education record?'
    )

    if (!confirmed) return

    setDeletingId(id)
    setError('')
    setSuccess('')

    try {
      await deleteCandidateEducation(id)

      setEducations((previous) =>
        previous.filter((item) => item.id !== id)
      )

      if (editingId === id) {
        resetForm()
      }

      setSuccess('Education deleted successfully.')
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
            My Education
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage your academic qualifications and education history.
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

      {/* Add / Edit Education Form */}

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
            <GraduationCap size={22} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {editingId !== null
                ? 'Edit Education'
                : 'Add Education'}
            </h2>

            <p className="text-sm text-slate-500">
              Enter your academic qualification details.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-6 space-y-5"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <EducationField
              label="Institution"
              name="institution"
              value={form.institution}
              onChange={handleChange}
              placeholder="e.g. LNCT&S Bhopal"
              required
              disabled={busy}
            />

            <EducationField
              label="Degree"
              name="degree"
              value={form.degree}
              onChange={handleChange}
              placeholder="e.g. Bachelor of Technology"
              required
              disabled={busy}
            />

            <EducationField
              label="Field of Study"
              name="field_of_study"
              value={form.field_of_study}
              onChange={handleChange}
              placeholder="e.g. Computer Science Engineering"
              disabled={busy}
            />

            <EducationField
              label="Grade / CGPA"
              name="grade"
              value={form.grade}
              onChange={handleChange}
              placeholder="e.g. 8.5 CGPA"
              disabled={busy}
            />

            <EducationField
              label="Start Year"
              name="start_year"
              type="number"
              value={form.start_year}
              onChange={handleChange}
              placeholder="e.g. 2022"
              required
              disabled={busy}
            />

            <EducationField
              label="End Year"
              name="end_year"
              type="number"
              value={form.end_year}
              onChange={handleChange}
              placeholder="Leave empty if ongoing"
              disabled={busy}
            />
          </div>

          <div>
            <label
              htmlFor="education-description"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Description
            </label>

            <textarea
              id="education-description"
              name="description"
              rows={4}
              value={form.description}
              onChange={handleChange}
              disabled={busy}
              placeholder="Describe your education, achievements or coursework..."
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
                  : 'Add Education'}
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

      {/* Education Records */}

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Education History
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Your academic qualifications.
            </p>
          </div>

          <span className="rounded-full bg-violet-50 px-3 py-1 text-sm font-bold text-violet-700">
            {educations.length} Records
          </span>
        </div>

        {loading ? (
          <div className="mt-8 flex items-center justify-center gap-3 py-12 text-slate-500">
            <LoaderCircle
              size={20}
              className="animate-spin"
            />
            Loading education...
          </div>
        ) : educations.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-10 text-center">
            <BookOpen
              size={32}
              className="mx-auto text-slate-400"
            />

            <h3 className="mt-3 font-semibold text-slate-800">
              No education records yet
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Add your first education record to showcase your qualifications.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {educations.map((education) => (
              <article
                key={education.id}
                className="rounded-xl border border-slate-200 p-5 transition hover:border-violet-200"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
                      <GraduationCap size={20} />
                    </div>

                    <div>
                      <h3 className="font-bold text-slate-900">
                        {education.degree}
                      </h3>

                      <p className="mt-1 text-sm font-medium text-violet-600">
                        {education.institution}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleEdit(education)}
                      disabled={busy}
                      aria-label={`Edit ${education.degree}`}
                      className="rounded-lg p-2 text-slate-400 hover:bg-violet-50 hover:text-violet-600 disabled:opacity-50"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(education.id)}
                      disabled={busy}
                      aria-label={`Delete ${education.degree}`}
                      className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                    >
                      {deletingId === education.id ? (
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
                  {education.field_of_study && (
                    <p>
                      <span className="font-semibold">
                        Field:
                      </span>{' '}
                      {education.field_of_study}
                    </p>
                  )}

                  <p>
                    <span className="font-semibold">
                      Duration:
                    </span>{' '}
                    {education.start_year} -{' '}
                    {education.end_year ?? 'Present'}
                  </p>

                  {education.grade && (
                    <p>
                      <span className="font-semibold">
                        Grade:
                      </span>{' '}
                      {education.grade}
                    </p>
                  )}

                  {education.description && (
                    <p className="whitespace-pre-wrap pt-2 text-slate-500">
                      {education.description}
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
