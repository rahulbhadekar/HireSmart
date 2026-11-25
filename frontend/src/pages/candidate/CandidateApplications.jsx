
import { useEffect, useState } from 'react'

import { getMyApplications } from '@/services/applicationService'

// ==========================================
// Application Status Filters
// ==========================================

const STATUS_FILTERS = [
  { value: 'ALL', label: 'All Statuses' },
  { value: 'APPLIED', label: 'Applied' },
  { value: 'REVIEWING', label: 'Reviewing' },
  { value: 'SHORTLISTED', label: 'Shortlisted' },
  { value: 'REJECTED', label: 'Rejected' },
  { value: 'HIRED', label: 'Hired' },
]

// ==========================================
// Default Application Summary
// ==========================================

const INITIAL_SUMMARY = {
  total: 0,
  applied: 0,
  reviewing: 0,
  shortlisted: 0,
  rejected: 0,
  hired: 0,
}

// ==========================================
// Summary Card Configuration
// ==========================================

const SUMMARY_CARDS = [
  {
    key: 'total',
    label: 'Total Applications',
    filter: 'ALL',
    color: 'text-indigo-600 dark:text-indigo-400',
  },
  {
    key: 'applied',
    label: 'Applied',
    filter: 'APPLIED',
    color: 'text-blue-600 dark:text-blue-400',
  },
  {
    key: 'reviewing',
    label: 'Reviewing',
    filter: 'REVIEWING',
    color: 'text-amber-600 dark:text-amber-400',
  },
  {
    key: 'shortlisted',
    label: 'Shortlisted',
    filter: 'SHORTLISTED',
    color: 'text-purple-600 dark:text-purple-400',
  },
  {
    key: 'rejected',
    label: 'Rejected',
    filter: 'REJECTED',
    color: 'text-red-600 dark:text-red-400',
  },
  {
    key: 'hired',
    label: 'Hired',
    filter: 'HIRED',
    color: 'text-green-600 dark:text-green-400',
  },
]

// ==========================================
// Status Badge Styles
// ==========================================

const STATUS_STYLES = {
  APPLIED:
    'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',

  REVIEWING:
    'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',

  SHORTLISTED:
    'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',

  REJECTED:
    'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',

  HIRED:
    'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
}

// ==========================================
// Format Text
// ==========================================

function formatText(value) {
  if (!value) return 'Not specified'

  return String(value)
    .toLowerCase()
    .replaceAll('_', ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
}

// ==========================================
// Format Date
// ==========================================

function formatDate(value) {
  if (!value) return 'Not available'

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return 'Not available'
  }

  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

// ==========================================
// Format Salary
// ==========================================

function formatSalary(minSalary, maxSalary) {
  const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  })

  if (minSalary != null && maxSalary != null) {
    return `${formatter.format(minSalary)} – ${formatter.format(maxSalary)}`
  }

  if (minSalary != null) {
    return `From ${formatter.format(minSalary)}`
  }

  if (maxSalary != null) {
    return `Up to ${formatter.format(maxSalary)}`
  }

  return 'Salary not disclosed'
}

// ==========================================
// Application Card
// ==========================================

function ApplicationCard({ application }) {
  const [showCoverLetter, setShowCoverLetter] =
    useState(false)

  const statusStyle =
    STATUS_STYLES[application.status] ||
    'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200'

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-slate-700 dark:bg-slate-900">

      {/* Job Header */}

      <div className="flex flex-wrap items-start justify-between gap-4">

        <div className="flex min-w-0 items-start gap-4">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-xl font-bold text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300">
            {application.company_name?.charAt(0).toUpperCase() || 'C'}
          </div>

          <div className="min-w-0">

            <h3 className="break-words text-lg font-semibold text-slate-900 dark:text-white">
              {application.job_title}
            </h3>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {application.company_name}
            </p>

          </div>

        </div>

        <span
          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyle}`}
        >
          {application.status_display ||
            formatText(application.status)}
        </span>

      </div>

      {/* Job Information */}

      <div className="mt-5 space-y-3">

        <p className="text-sm text-slate-600 dark:text-slate-300">
          Location: {application.location || 'Not specified'}
        </p>

        <div className="flex flex-wrap gap-2">

          <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {formatText(application.job_type)}
          </span>

          <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {formatText(application.work_mode)}
          </span>

        </div>

        <p className="font-semibold text-slate-800 dark:text-slate-100">
          {formatSalary(
            application.min_salary,
            application.max_salary
          )}
        </p>

        {application.job_status !== 'ACTIVE' && (
          <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
            Job status: {formatText(application.job_status)}
          </p>
        )}

      </div>

      {/* Application Timeline */}

      <div className="mt-5 space-y-2 border-t border-slate-200 pt-4 dark:border-slate-700">

        <p className="text-xs text-slate-500 dark:text-slate-400">
          Applied on: {formatDate(application.applied_at)}
        </p>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          Last updated: {formatDate(application.updated_at)}
        </p>

      </div>

      {/* Cover Letter */}

      {application.cover_letter?.trim() && (

        <div className="mt-4">

          <button
            type="button"
            aria-expanded={showCoverLetter}
            onClick={() =>
              setShowCoverLetter((previous) => !previous)
            }
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {showCoverLetter
              ? 'Hide Cover Letter'
              : 'View Cover Letter'}
          </button>

          {showCoverLetter && (

            <div className="mt-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-800">

              <h4 className="mb-2 text-sm font-semibold text-slate-900 dark:text-white">
                Cover Letter
              </h4>

              <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {application.cover_letter}
              </p>

            </div>

          )}

        </div>

      )}

    </article>
  )
}

// ==========================================
// Candidate Applications Page
// ==========================================

function CandidateApplications() {
  const [applications, setApplications] = useState([])
  const [summary, setSummary] = useState(INITIAL_SUMMARY)

  const [status, setStatus] = useState('ALL')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  // ========================================
  // Fetch Applications
  // ========================================

  useEffect(() => {
    const controller = new AbortController()

    async function loadApplications() {
      try {
        const data = await getMyApplications({
          status,
          signal: controller.signal,
        })

        if (controller.signal.aborted) return

        setApplications(data.applications)
        setSummary(data.summary)
        setError('')
      } catch (err) {
        if (controller.signal.aborted) return

        const detail = err.response?.data?.detail

        setError(
          typeof detail === 'string'
            ? detail
            : 'Unable to load applications. Please try again.'
        )

        setApplications([])
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadApplications()

    return () => controller.abort()
  }, [status, refreshKey])

  // ========================================
  // Handle Status Filter
  // ========================================

  function handleStatusChange(nextStatus) {
    if (nextStatus === status) return

    setLoading(true)
    setError('')
    setStatus(nextStatus)
  }

  // ========================================
  // Refresh Applications
  // ========================================

  function handleRefresh() {
    setLoading(true)
    setError('')
    setRefreshKey((previous) => previous + 1)
  }

  return (
    <div className="space-y-6">

      {/* Page Header */}

      <div className="flex flex-wrap items-start justify-between gap-4">

        <div>

          <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            My Applications
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Track and manage your job applications in one place.
          </p>

        </div>

        <button
          type="button"
          disabled={loading}
          onClick={handleRefresh}
          className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          {loading ? 'Loading...' : 'Refresh'}
        </button>

      </div>

      {/* Summary Cards */}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">

        {SUMMARY_CARDS.map((card) => (

          <button
            key={card.key}
            type="button"
            aria-pressed={status === card.filter}
            onClick={() => handleStatusChange(card.filter)}
            className={`rounded-2xl border bg-white p-4 text-left shadow-sm transition-all hover:shadow-md dark:bg-slate-900 ${
              status === card.filter
                ? 'border-indigo-500 ring-1 ring-indigo-500'
                : 'border-slate-200 dark:border-slate-700'
            }`}
          >

            <p className={`text-3xl font-bold ${card.color}`}>
              {summary[card.key]}
            </p>

            <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
              {card.label}
            </p>

          </button>

        ))}

      </div>

      {/* Applications Filter */}

      <section className="space-y-5">

        <div className="flex flex-wrap items-center justify-between gap-3">

          <div>

            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Your Applications
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {loading
                ? 'Loading applications...'
                : error
                  ? 'Applications unavailable'
                  : `${applications.length} application(s) found`}
            </p>

          </div>

          <select
            aria-label="Filter applications by status"
            value={status}
            onChange={(event) =>
              handleStatusChange(event.target.value)
            }
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >

            {STATUS_FILTERS.map((filter) => (

              <option
                key={filter.value}
                value={filter.value}
              >
                {filter.label}
              </option>

            ))}

          </select>

        </div>

        {/* Loading State */}

        {loading && (

          <div
            role="status"
            className="grid gap-4 lg:grid-cols-2"
          >

            {[1, 2].map((item) => (

              <div
                key={item}
                className="animate-pulse space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900"
              >

                <div className="h-6 w-2/3 rounded bg-slate-200 dark:bg-slate-700" />

                <div className="h-4 w-1/2 rounded bg-slate-200 dark:bg-slate-700" />

                <div className="h-4 w-3/4 rounded bg-slate-200 dark:bg-slate-700" />

                <div className="h-10 rounded bg-slate-200 dark:bg-slate-700" />

              </div>

            ))}

          </div>

        )}

        {/* Error State */}

        {!loading && error && (

          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-900 dark:bg-red-950/30"
          >

            <h3 className="font-semibold text-red-700 dark:text-red-400">
              Something went wrong
            </h3>

            <p className="mt-2 text-sm text-red-600 dark:text-red-300">
              {error}
            </p>

            <button
              type="button"
              onClick={handleRefresh}
              className="mt-4 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-red-700"
            >
              Try Again
            </button>

          </div>

        )}

        {/* Empty State */}

        {!loading && !error && applications.length === 0 && (

          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center dark:border-slate-700 dark:bg-slate-900">

            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-2xl font-bold text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-300">
              0
            </div>

            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
              No applications found
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
              {status === 'ALL'
                ? 'Your job applications will appear here once you apply for a job.'
                : 'No applications match the selected status.'}
            </p>

            {status !== 'ALL' && (

              <button
                type="button"
                onClick={() => handleStatusChange('ALL')}
                className="mt-5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
              >
                View All Applications
              </button>

            )}

          </div>

        )}

        {/* Application Cards */}

        {!loading && !error && applications.length > 0 && (

          <div className="grid gap-4 lg:grid-cols-2">

            {applications.map((application) => (

              <ApplicationCard
                key={application.id}
                application={application}
              />

            ))}

          </div>

        )}

      </section>

    </div>
  )
}

export default CandidateApplications
