
import { useEffect, useState } from 'react'
import {
  AlertCircle,
  BriefcaseBusiness,
  CheckCircle2,
  ExternalLink,
  LoaderCircle,
  MapPin,
  RefreshCw,
  Search,
  Target,
  XCircle,
} from 'lucide-react'

import { getMyResumes } from '@/services/resumeService'
import { getJobRecommendations } from '@/services/jobRecommendationService'

function getErrorMessage(error) {
  const data = error?.response?.data

  if (typeof data?.message === 'string') return data.message
  if (typeof data?.detail === 'string') return data.detail

  return error?.message || 'Something went wrong.'
}

function SkillBadges({ title, skills, variant = 'matched' }) {
  if (!Array.isArray(skills) || skills.length === 0) return null

  const matched = variant === 'matched'

  return (
    <div>
      <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
        {matched ? (
          <CheckCircle2 size={16} className="text-emerald-600" />
        ) : (
          <XCircle size={16} className="text-red-500" />
        )}
        {title}
      </p>

      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span
            key={`${skill}-${index}`}
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              matched
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-red-50 text-red-700'
            }`}
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}

function JobCard({ job }) {
  const score = Number(job.match_score)
  const safeScore = Number.isFinite(score)
    ? Math.max(0, Math.min(100, score))
    : 0

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            {job.job_title}
          </h3>

          <p className="mt-1 font-medium text-violet-600">
            {job.company}
          </p>

          <div className="mt-3 flex flex-wrap gap-3 text-sm text-slate-500">
            {job.location && (
              <span className="flex items-center gap-1">
                <MapPin size={15} />
                {job.location}
              </span>
            )}

            {job.job_type && (
              <span className="flex items-center gap-1">
                <BriefcaseBusiness size={15} />
                {job.job_type}
              </span>
            )}

            {job.work_mode && (
              <span>{job.work_mode}</span>
            )}
          </div>
        </div>

        <div className="text-right">
          <p className="text-3xl font-bold text-violet-600">
            {Number.isFinite(score) ? `${score}%` : 'N/A'}
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Match Score
          </p>

          <p className="mt-1 text-xs font-semibold text-slate-700">
            {job.match_category}
          </p>
        </div>
      </div>

      <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-violet-600"
          style={{ width: `${safeScore}%` }}
        />
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <SkillBadges
          title="Matched Required Skills"
          skills={job.matched_required_skills}
        />

        <SkillBadges
          title="Matched Optional Skills"
          skills={job.matched_optional_skills}
        />

        <SkillBadges
          title="Missing Required Skills"
          skills={job.missing_required_skills}
          variant="missing"
        />

        <SkillBadges
          title="Missing Optional Skills"
          skills={job.missing_optional_skills}
          variant="missing"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <p className="text-sm text-slate-500">
          Missing Skills: <strong>{job.total_missing_skills ?? 0}</strong>
        </p>

        <a
          href={`/jobs/${job.job_id}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-violet-600 hover:text-violet-700"
        >
          View Job Details
          <ExternalLink size={15} />
        </a>
      </div>
    </article>
  )
}

export default function CandidateJobRecommendations() {
  const [resumes, setResumes] = useState([])
  const [selectedResumeId, setSelectedResumeId] = useState('')
  const [minScore, setMinScore] = useState(30)
  const [limit, setLimit] = useState(10)

  const [result, setResult] = useState(null)
  const [loadingResumes, setLoadingResumes] = useState(true)
  const [loadingRecommendations, setLoadingRecommendations] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadResumes() {
      try {
        const data = await getMyResumes({
          signal: controller.signal,
        })

        if (controller.signal.aborted) return

        setResumes(data)

        const primary = data.find((resume) => resume.is_primary)
        const selected = primary || data[0]

        if (selected) {
          setSelectedResumeId(String(selected.id))
        }
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(getErrorMessage(requestError))
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoadingResumes(false)
        }
      }
    }

    loadResumes()

    return () => controller.abort()
  }, [])

  async function handleFindRecommendations() {
    if (!selectedResumeId || loadingRecommendations) return

    setLoadingRecommendations(true)
    setError('')
    setResult(null)

    try {
      const data = await getJobRecommendations(
        Number(selectedResumeId),
        {
          minScore: Number(minScore),
          limit: Number(limit),
        }
      )

      setResult(data)
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setLoadingRecommendations(false)
    }
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 pb-8">

      {/* Header */}
      <div>
        <p className="text-sm font-medium text-violet-600">
          Candidate Workspace
        </p>

        <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
          Job Recommendations
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Discover jobs that match your resume skills and experience.
        </p>
      </div>

      {/* Filters */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-5 flex items-center gap-2 text-lg font-bold text-slate-900">
          <Target size={20} className="text-violet-600" />
          Find Matching Jobs
        </h2>

        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label
              htmlFor="recommendation-resume"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Select Resume
            </label>

            <select
              id="recommendation-resume"
              value={selectedResumeId}
              onChange={(event) => {
                setSelectedResumeId(event.target.value)
                setResult(null)
              }}
              disabled={loadingResumes || loadingRecommendations}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-violet-500"
            >
              <option value="">Select a resume</option>

              {resumes.map((resume) => (
                <option key={resume.id} value={resume.id}>
                  {resume.original_filename}
                  {resume.is_primary ? ' (Primary)' : ''}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="recommendation-score"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Minimum Match Score
            </label>

            <select
              id="recommendation-score"
              value={minScore}
              onChange={(event) => {
                setMinScore(Number(event.target.value))
                setResult(null)
              }}
              disabled={loadingRecommendations}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-violet-500"
            >
              {[0, 20, 30, 40, 50, 60, 70, 80, 90].map((score) => (
                <option key={score} value={score}>
                  {score}%
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="recommendation-limit"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Maximum Jobs
            </label>

            <select
              id="recommendation-limit"
              value={limit}
              onChange={(event) => {
                setLimit(Number(event.target.value))
                setResult(null)
              }}
              disabled={loadingRecommendations}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-violet-500"
            >
              {[5, 10, 20, 30, 50].map((value) => (
                <option key={value} value={value}>
                  {value} Jobs
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="button"
          onClick={handleFindRecommendations}
          disabled={
            loadingResumes ||
            loadingRecommendations ||
            !selectedResumeId
          }
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loadingRecommendations ? (
            <RefreshCw size={17} className="animate-spin" />
          ) : (
            <Search size={17} />
          )}

          {loadingRecommendations
            ? 'Finding Recommendations...'
            : 'Find Recommended Jobs'}
        </button>
      </section>

      {/* Error */}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle size={19} />
          <span>{error}</span>
        </div>
      )}

      {/* No Resumes */}
      {!loadingResumes && resumes.length === 0 && !error && (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <BriefcaseBusiness
            size={32}
            className="mx-auto text-slate-400"
          />
          <p className="mt-3 font-semibold text-slate-800">
            No resumes available
          </p>
          <p className="mt-2 text-sm text-slate-500">
            Upload a resume before finding job recommendations.
          </p>
        </div>
      )}

      {/* Loading */}
      {loadingResumes && (
        <div className="flex items-center justify-center gap-3 rounded-xl bg-white p-8 text-slate-500">
          <LoaderCircle size={20} className="animate-spin" />
          Loading resumes...
        </div>
      )}

      {/* Results */}
      {result && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Recommended Jobs
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {result.recommendation_count ?? result.recommendations.length}{' '}
                matching jobs found
              </p>
            </div>

            <button
              type="button"
              onClick={handleFindRecommendations}
              disabled={loadingRecommendations}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          {result.recommendations.length > 0 ? (
            <div className="grid gap-5 lg:grid-cols-2">
              {result.recommendations.map((job) => (
                <JobCard key={job.job_id} job={job} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
              <Search
                size={34}
                className="mx-auto text-slate-400"
              />

              <h3 className="mt-4 text-lg font-bold text-slate-900">
                No Matching Jobs Found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Try lowering the minimum match score or
                analyzing your resume again.
              </p>
            </div>
          )}
        </>
      )}
    </div>
  )
}
