import { useEffect, useState } from 'react'

import {
  Link,
  useParams,
  useNavigate,
} from 'react-router-dom'

import {
  ArrowLeft,
  Building2,
  MapPin,
  BriefcaseBusiness,
  Clock3,
  IndianRupee,
  Bookmark,
  CheckCircle2,
  Send,
  Globe,
  ExternalLink,
  AlertCircle,
  LoaderCircle,
  ShieldCheck,
} from 'lucide-react'

import toast from 'react-hot-toast'

import useAuth from '@/hooks/useAuth'

import {
  getJobDetails,
} from '@/services/jobService'

import {
  getSavedJobs,
  saveJob,
  unsaveJob,
} from '@/services/savedJobService'

import {
  getMyApplications,
  applyForJob,
} from '@/services/applicationService'

const PRIMARY_BUTTON =
  'inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50'

const SECONDARY_BUTTON =
  'inline-flex w-full items-center justify-center gap-2 rounded-xl border border-violet-200 bg-violet-50 px-5 py-3.5 text-sm font-semibold text-violet-700 transition hover:bg-violet-100 disabled:opacity-50'

function formatSalary(min, max) {
  const format = (value) =>
    new Intl.NumberFormat('en-IN').format(value)

  if (min != null && max != null) {
    return `₹${format(min)} - ₹${format(max)}`
  }

  if (min != null) return `From ₹${format(min)}`
  if (max != null) return `Up to ₹${format(max)}`

  return 'Not disclosed'
}

function safeWebsite(value) {
  try {
    const url = new URL(value)

    if (
      url.protocol === 'https:' ||
      url.protocol === 'http:'
    ) {
      return url.href
    }
  } catch {
    return null
  }

  return null
}

function InfoItem({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3">

      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
        {icon}
      </div>

      <div>
        <p className="text-xs text-slate-500">
          {label}
        </p>

        <p className="mt-1 text-sm font-semibold text-slate-800">
          {value}
        </p>
      </div>

    </div>
  )
}

function SkillSection({ title, skills }) {
  return (
    <div>

      <h3 className="mb-3 font-semibold text-slate-800">
        {title}
      </h3>

      {skills.length ? (

        <div className="flex flex-wrap gap-2">

          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-lg border border-violet-100 bg-violet-50 px-4 py-2 text-sm font-medium text-violet-700"
            >
              {skill}
            </span>
          ))}

        </div>

      ) : (

        <p className="text-sm text-slate-500">
          No skills specified.
        </p>

      )}

    </div>
  )
}

function JobDetailsContent({ jobId, user }) {
  const navigate = useNavigate()

  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  const [saved, setSaved] = useState(false)
  const [applied, setApplied] = useState(false)

  const [checkingActions, setCheckingActions] =
    useState(Boolean(user?.role === 'CANDIDATE'))

  const [actionError, setActionError] = useState('')

  const [saving, setSaving] = useState(false)
  const [applying, setApplying] = useState(false)

  const [showApplication, setShowApplication] =
    useState(false)

  const [coverLetter, setCoverLetter] =
    useState('')

  const [applicationError, setApplicationError] =
    useState('')

  const isCandidate =
    user?.role === 'CANDIDATE'

  const isRecruiter =
    user?.role === 'RECRUITER'

  useEffect(() => {
    const controller = new AbortController()

    async function loadJob() {
      setLoading(true)
      setError('')

      try {
        const data = await getJobDetails(jobId, {
          signal: controller.signal,
        })

        if (!controller.signal.aborted) {
          setJob(data)
        }
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setJob(null)

          setError(
            requestError.response?.status === 404
              ? 'This job is no longer available.'
              : 'Unable to load job details.'
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadJob()

    return () => controller.abort()

  }, [jobId, refreshKey])

  useEffect(() => {
    if (!isCandidate) return

    const controller = new AbortController()

    async function loadCandidateActions() {
      setCheckingActions(true)
      setActionError('')

      try {
        const [savedData, applicationData] =
          await Promise.all([
            getSavedJobs({
              signal: controller.signal,
            }),

            getMyApplications({
              signal: controller.signal,
            }),
          ])

        if (!controller.signal.aborted) {
          setSaved(
            savedData.saved_jobs.some(
              (item) =>
                item.job_id === Number(jobId)
            )
          )

          setApplied(
            applicationData.applications.some(
              (item) =>
                item.job_id === Number(jobId)
            )
          )
        }
      } catch {
        if (!controller.signal.aborted) {
          setActionError(
            'Unable to verify saved jobs or application status. Please retry.'
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setCheckingActions(false)
        }
      }
    }

    loadCandidateActions()

    return () => controller.abort()

  }, [jobId, isCandidate, refreshKey])

  function requireCandidate() {
    if (!user) {
      navigate('/login', {
        state: {
          from: `/jobs/${jobId}`,
        },
      })

      return false
    }

    if (!isCandidate) {
      toast.error(
        'This feature is available to candidates only.'
      )

      return false
    }

    return true
  }

  async function handleSaveJob() {
    if (!requireCandidate()) return

    if (
      saving ||
      checkingActions ||
      actionError
    ) return

    setSaving(true)

    try {
      if (saved) {
        await unsaveJob(jobId)

        setSaved(false)

        toast.success(
          'Job removed from saved jobs.'
        )
      } else {
        await saveJob(jobId)

        setSaved(true)

        toast.success(
          'Job saved successfully.'
        )
      }
    } catch {
      toast.error(
        'Unable to update saved job. Please retry.'
      )

      setRefreshKey(
        (previous) => previous + 1
      )
    } finally {
      setSaving(false)
    }
  }

  function handleApplyClick() {
    if (!requireCandidate()) return

    if (
      applied ||
      applying ||
      checkingActions ||
      actionError
    ) return

    setShowApplication(true)
    setApplicationError('')
  }

  async function handleApply(event) {
    event.preventDefault()

    if (
      !requireCandidate() ||
      applied ||
      applying ||
      checkingActions ||
      actionError
    ) return

    setApplying(true)
    setApplicationError('')

    try {
      await applyForJob(jobId, {
        coverLetter,
      })

      setApplied(true)
      setShowApplication(false)
      setCoverLetter('')

      toast.success(
        'Application submitted successfully!'
      )
    } catch (requestError) {
      const data = requestError.response?.data

      const message =
        Array.isArray(data?.job) &&
        typeof data.job[0] === 'string'
          ? data.job[0]
          : 'Unable to submit application. Please retry.'

      setApplicationError(message)

      setRefreshKey(
        (previous) => previous + 1
      )
    } finally {
      setApplying(false)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-slate-50">

        <LoaderCircle
          size={40}
          className="animate-spin text-violet-600"
        />

        <p className="text-sm text-slate-500">
          Loading job details...
        </p>

      </div>
    )
  }

  if (error || !job) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4">

        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center">

          <AlertCircle
            size={48}
            className="mx-auto text-violet-500"
          />

          <h1 className="mt-5 text-xl font-bold">
            Job unavailable
          </h1>

          <p className="mt-3 text-sm text-slate-500">
            {error}
          </p>

          <button
            onClick={() =>
              setRefreshKey(
                (previous) => previous + 1
              )
            }
            className={`${PRIMARY_BUTTON} mt-6`}
          >
            Try Again
          </button>

          <Link
            to="/jobs"
            className={`${SECONDARY_BUTTON} mt-3`}
          >
            Browse Other Jobs
          </Link>

        </div>

      </div>
    )
  }

  const company = job.company_details || {}

  const website = safeWebsite(company.website)

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Job Header */}

      <section className="bg-gradient-to-br from-violet-950 via-violet-800 to-indigo-700 px-4 py-12 text-white">

        <div className="mx-auto max-w-7xl">

          <Link
            to="/jobs"
            className="inline-flex items-center gap-2 text-sm text-violet-100 hover:text-white"
          >
            <ArrowLeft size={18} />
            Back to Find Jobs
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-6">

            <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-3xl bg-white text-violet-600 shadow-xl">

              {job.company_logo ? (
                <img
                  src={job.company_logo}
                  alt={job.company_name}
                  className="h-full w-full object-contain"
                />
              ) : (
                <Building2 size={42} />
              )}

            </div>

            <div className="min-w-0 flex-1">

              <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-medium text-emerald-100">
                Actively Hiring
              </span>

              <h1 className="mt-4 text-3xl font-extrabold md:text-5xl">
                {job.title}
              </h1>

              <p className="mt-3 text-lg text-violet-100">
                {job.company_name}
              </p>

              <div className="mt-4 flex flex-wrap gap-4 text-sm text-violet-100">

                <span className="flex items-center gap-2">
                  <MapPin size={17} />
                  {job.location}
                </span>

                <span className="flex items-center gap-2">
                  <BriefcaseBusiness size={17} />
                  {job.job_type_display}
                </span>

                <span className="flex items-center gap-2">
                  <Globe size={17} />
                  {job.work_mode_display}
                </span>

              </div>

            </div>

          </div>

        </div>

      </section>

      <section className="mx-auto grid max-w-7xl items-start gap-7 px-4 py-10 lg:grid-cols-[minmax(0,1fr)_350px]">

        {/* Main Content */}

        <div className="space-y-6">

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">

            <h2 className="text-xl font-bold text-slate-900">
              Job Overview
            </h2>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">

              <InfoItem
                icon={<BriefcaseBusiness size={20} />}
                label="Employment Type"
                value={job.job_type_display}
              />

              <InfoItem
                icon={<Globe size={20} />}
                label="Work Mode"
                value={job.work_mode_display}
              />

              <InfoItem
                icon={<Clock3 size={20} />}
                label="Experience"
                value={
                  job.max_experience != null
                    ? `${job.min_experience} - ${job.max_experience} years`
                    : `${job.min_experience}+ years`
                }
              />

              <InfoItem
                icon={<IndianRupee size={20} />}
                label="Salary Range"
                value={formatSalary(
                  job.min_salary,
                  job.max_salary
                )}
              />

              <InfoItem
                icon={<MapPin size={20} />}
                label="Location"
                value={job.location}
              />

              <InfoItem
                icon={<Clock3 size={20} />}
                label="Posted On"
                value={new Date(
                  job.created_at
                ).toLocaleDateString('en-IN')}
              />

            </div>

          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">

            <h2 className="text-xl font-bold text-slate-900">
              Job Description
            </h2>

            <p className="mt-5 whitespace-pre-wrap break-words text-sm leading-8 text-slate-600 md:text-base">
              {job.description ||
                'No description provided.'}
            </p>

          </article>

          <article className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">

            <h2 className="text-xl font-bold text-slate-900">
              Skills & Requirements
            </h2>

            <SkillSection
              title="Required Skills"
              skills={job.required_skills || []}
            />

            <SkillSection
              title="Preferred Skills"
              skills={job.optional_skills || []}
            />

          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">

            <h2 className="text-xl font-bold text-slate-900">
              About the Company
            </h2>

            <div className="mt-5 flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                <Building2 size={26} />
              </div>

              <div>

                <h3 className="font-bold">
                  {company.name ||
                    job.company_name}
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  {company.industry}
                </p>

              </div>

            </div>

            <p className="mt-5 whitespace-pre-wrap break-words text-sm leading-7 text-slate-600">
              {company.description ||
                'Company information is not available.'}
            </p>

            {company.location && (
              <p className="mt-4 flex items-center gap-2 text-sm text-slate-500">
                <MapPin size={16} />
                {company.location}
              </p>
            )}

            {website && (
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-violet-600"
              >
                Visit Company Website
                <ExternalLink size={15} />
              </a>
            )}

          </article>

        </div>

        {/* Application Sidebar */}

        <aside className="space-y-5 lg:sticky lg:top-24">

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <h2 className="text-xl font-bold text-slate-900">
              Interested in this role?
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Take the next step in your career.
              Submit your application or save this
              opportunity for later.
            </p>

            {actionError && (
              <div
                role="alert"
                className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-600"
              >

                {actionError}

                <button
                  onClick={() =>
                    setRefreshKey(
                      (previous) => previous + 1
                    )
                  }
                  className="mt-2 block font-semibold underline"
                >
                  Retry
                </button>

              </div>
            )}

            {isRecruiter ? (

              <div className="mt-6 rounded-xl bg-violet-50 p-4 text-sm leading-6 text-violet-700">
                Applications and saved jobs are
                available to candidate accounts.
              </div>

            ) : (

              <div className="mt-6 space-y-3">

                <button
                  onClick={handleApplyClick}
                  disabled={
                    applied ||
                    applying ||
                    checkingActions ||
                    Boolean(actionError)
                  }
                  className={PRIMARY_BUTTON}
                >

                  {applied ? (
                    <CheckCircle2 size={19} />
                  ) : (
                    <Send size={18} />
                  )}

                  {checkingActions
                    ? 'Checking status...'
                    : applied
                      ? 'Already Applied'
                      : user
                        ? 'Apply Now'
                        : 'Login to Apply'}

                </button>

                <button
                  onClick={handleSaveJob}
                  disabled={
                    saving ||
                    checkingActions ||
                    Boolean(actionError)
                  }
                  className={SECONDARY_BUTTON}
                >

                  <Bookmark
                    size={19}
                    fill={
                      saved
                        ? 'currentColor'
                        : 'none'
                    }
                  />

                  {saving
                    ? 'Updating...'
                    : saved
                      ? 'Remove Saved Job'
                      : 'Save Job'}

                </button>

              </div>

            )}

            {showApplication && !applied && (

              <form
                onSubmit={handleApply}
                className="mt-6 space-y-4 border-t border-slate-100 pt-6"
              >

                <h3 className="font-bold text-slate-900">
                  Submit Application
                </h3>

                <label className="block">

                  <span className="text-sm font-medium text-slate-700">
                    Cover Letter (Optional)
                  </span>

                  <textarea
                    rows={6}
                    maxLength={5000}
                    value={coverLetter}
                    disabled={applying}
                    onChange={(event) =>
                      setCoverLetter(
                        event.target.value
                      )
                    }
                    placeholder="Tell the recruiter why you are a good fit for this role..."
                    className="mt-2 w-full resize-y rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-violet-500"
                  />

                </label>

                <p className="text-right text-xs text-slate-400">
                  {coverLetter.length}/5000
                </p>

                {applicationError && (
                  <p
                    role="alert"
                    className="rounded-xl bg-red-50 p-3 text-sm text-red-600"
                  >
                    {applicationError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={
                    applying ||
                    checkingActions ||
                    Boolean(actionError)
                  }
                  className={PRIMARY_BUTTON}
                >

                  {applying ? (
                    <LoaderCircle
                      size={18}
                      className="animate-spin"
                    />
                  ) : (
                    <Send size={18} />
                  )}

                  {applying
                    ? 'Submitting...'
                    : 'Confirm Application'}

                </button>

                <button
                  type="button"
                  disabled={applying}
                  onClick={() =>
                    setShowApplication(false)
                  }
                  className={SECONDARY_BUTTON}
                >
                  Cancel
                </button>

              </form>

            )}

          </div>

          <div className="rounded-2xl border border-violet-100 bg-violet-50 p-5">

            <div className="flex items-center gap-3">

              <ShieldCheck
                size={24}
                className="shrink-0 text-violet-600"
              />

              <h3 className="font-bold text-violet-900">
                Apply Safely
              </h3>

            </div>

            <p className="mt-3 text-sm leading-6 text-violet-700">
              Never pay money or share sensitive
              financial information to secure a job.
              Always verify the employer independently.
            </p>

          </div>

        </aside>

      </section>

    </div>
  )
}

export default function JobDetailsPage() {
  const { id } = useParams()

  const { user } = useAuth()

  return (
    <JobDetailsContent
      key={`${id}-${user?.id ?? 'guest'}-${user?.role ?? 'guest'}`}
      jobId={id}
      user={user}
    />
  )
}