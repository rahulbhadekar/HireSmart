
import { useEffect, useState } from 'react'

import {
  Bookmark,
  BriefcaseBusiness,
  Building2,
  MapPin,
  Trash2,
} from 'lucide-react'

import {
  getSavedJobs,
  unsaveJob,
} from '@/services/savedJobService'


// ==========================================
// Helpers
// ==========================================

function formatSalary(min, max) {
  const format = (value) =>
    `₹${Number(value).toLocaleString('en-IN')}`

  if (min != null && max != null) {
    return `${format(min)} - ${format(max)}`
  }

  if (min != null) {
    return `From ${format(min)}`
  }

  if (max != null) {
    return `Up to ${format(max)}`
  }

  return 'Not disclosed'
}


function formatLabel(value) {
  if (!value) return 'Not specified'

  return value
    .toLowerCase()
    .split('_')
    .map(
      (word) =>
        word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(' ')
}


function getErrorMessage(error) {
  const detail = error?.response?.data?.detail
  const message = error?.response?.data?.message

  if (typeof detail === 'string') return detail
  if (typeof message === 'string') return message

  return (
    error?.message ||
    'Something went wrong. Please try again.'
  )
}


// ==========================================
// Candidate Saved Jobs Page
// Step 248 - Saved Jobs Management
// ==========================================

export default function CandidateSavedJobs() {
  const [savedJobs, setSavedJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [removingJobId, setRemovingJobId] = useState(null)

  // ==========================================
  // Load Saved Jobs
  // ==========================================

  useEffect(() => {
    const controller = new AbortController()

    async function fetchSavedJobs() {
      try {
        const data = await getSavedJobs({
          signal: controller.signal,
        })

        if (!controller.signal.aborted) {
          setSavedJobs(data.saved_jobs)
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(getErrorMessage(err))
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchSavedJobs()

    return () => {
      controller.abort()
    }
  }, [])

  // ==========================================
  // Remove Saved Job
  // ==========================================

  async function handleUnsave(jobId) {
    if (removingJobId !== null) return

    setRemovingJobId(jobId)
    setError('')
    setSuccess('')

    try {
      const result = await unsaveJob(jobId)

      setSavedJobs((current) =>
        current.filter(
          (item) => item.job_id !== jobId
        )
      )

      setSuccess(
        result.message ||
        'Job removed from saved jobs successfully.'
      )
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setRemovingJobId(null)
    }
  }

  // ==========================================
  // Render Dashboard
  // ==========================================

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 p-4 sm:p-6">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Saved Jobs
          </h1>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Manage job opportunities you have bookmarked.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl bg-indigo-50 px-4 py-2 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
          <Bookmark size={18} />

          <span className="font-semibold">
            {savedJobs.length} Saved
          </span>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300"
        >
          {error}
        </div>
      )}

      {/* Success Alert */}
      {success && (
        <div
          role="status"
          className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700 dark:border-green-900 dark:bg-green-950/30 dark:text-green-300"
        >
          {success}
        </div>
      )}

      {/* Loading State */}
      {loading ? (
        <div
          role="status"
          className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
        >
          Loading saved jobs...
        </div>
      ) : savedJobs.length === 0 ? (

        /* Empty State */
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
            <Bookmark size={30} />
          </div>

          <h2 className="mt-5 text-xl font-semibold text-slate-900 dark:text-white">
            No saved jobs yet
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
            Save jobs you are interested in and they will appear here.
          </p>
        </div>
      ) : (

        /* Saved Jobs Cards */
        <div className="grid gap-5 md:grid-cols-2">
          {savedJobs.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              {/* Job Header */}
              <div className="flex items-start gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                  <BriefcaseBusiness size={23} />
                </div>

                <div className="min-w-0 flex-1">
                  <h2 className="break-words text-lg font-semibold text-slate-900 dark:text-white">
                    {item.job_title}
                  </h2>

                  <div className="mt-1 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <Building2 size={15} />
                    <span>{item.company_name}</span>
                  </div>
                </div>
              </div>

              {/* Job Tags */}
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  {formatLabel(item.job_type)}
                </span>

                <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
                  {formatLabel(item.work_mode)}
                </span>

                <span className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                  {formatLabel(item.job_status)}
                </span>
              </div>

              {/* Job Details */}
              <div className="mt-5 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <MapPin
                    size={17}
                    className="shrink-0"
                  />

                  <span>
                    {item.location || 'Not specified'}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    Salary:
                  </span>

                  <span>
                    {formatSalary(
                      item.min_salary,
                      item.max_salary
                    )}
                  </span>
                </div>

                <div className="text-xs text-slate-400">
                  Saved on{' '}
                  {new Date(
                    item.saved_at
                  ).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </div>
              </div>

              {/* Remove Saved Job */}
              <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() =>
                    handleUnsave(item.job_id)
                  }
                  disabled={removingJobId !== null}
                  className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/30"
                >
                  <Trash2 size={16} />

                  {removingJobId === item.job_id
                    ? 'Removing...'
                    : 'Remove Saved Job'}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
