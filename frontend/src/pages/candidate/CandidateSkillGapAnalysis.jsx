
import { useEffect, useState } from 'react'
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  LoaderCircle,
  RefreshCw,
  Target,
  TrendingUp,
} from 'lucide-react'

import { getSkillGapAnalysis } from '@/services/skillGapService'

const PRIORITIES = ['ALL', 'HIGH', 'MEDIUM', 'LOW']

const priorityStyles = {
  HIGH: 'bg-red-100 text-red-700',
  MEDIUM: 'bg-amber-100 text-amber-700',
  LOW: 'bg-emerald-100 text-emerald-700',
}

function getErrorMessage(error) {
  const data = error?.response?.data

  if (typeof data?.detail === 'string') {
    return data.detail
  }

  if (typeof data?.message === 'string') {
    return data.message
  }

  return error?.message || 'Unable to load skill gap analysis.'
}

function SummaryCard({ label, value, icon: Icon }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-slate-500">
          {label}
        </p>

        <div className="rounded-xl bg-violet-50 p-2 text-violet-600">
          <Icon size={19} />
        </div>
      </div>

      <p className="mt-4 text-3xl font-bold text-slate-900">
        {value ?? 0}
      </p>
    </div>
  )
}

function RecommendationCard({ recommendation }) {
  const priority = String(
    recommendation.priority || 'LOW'
  ).toUpperCase()

  const percentage = Number(
    recommendation.occurrence_percentage
  )

  const safePercentage = Number.isFinite(percentage)
    ? Math.max(0, Math.min(100, percentage))
    : 0

  const affectedJobs = Array.isArray(
    recommendation.affected_job_ids
  )
    ? recommendation.affected_job_ids
    : []

  const learningPath = recommendation.learning_path

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-bold text-slate-900">
              {recommendation.skill}
            </h3>

            <span
              className={`rounded-full px-3 py-1 text-xs font-bold ${
                priorityStyles[priority] || priorityStyles.LOW
              }`}
            >
              {priority} Priority
            </span>
          </div>

          <p className="mt-2 text-sm text-slate-500">
            {recommendation.category || 'General Skill'}
          </p>
        </div>

        <div className="text-right">
          <p className="text-2xl font-bold text-violet-600">
            {Number.isFinite(percentage)
              ? `${percentage}%`
              : 'N/A'}
          </p>

          <p className="text-xs text-slate-500">
            Missing frequency
          </p>
        </div>
      </div>

      <div className="mt-5">
        <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-violet-600"
            style={{ width: `${safePercentage}%` }}
          />
        </div>

        <p className="mt-2 text-sm text-slate-500">
          Missing in {recommendation.missing_in_jobs ?? 0}{' '}
          analyzed job(s)
        </p>
      </div>

      {affectedJobs.length > 0 && (
        <div className="mt-5">
          <p className="mb-2 text-sm font-semibold text-slate-700">
            Affected Job IDs
          </p>

          <div className="flex flex-wrap gap-2">
            {affectedJobs.map((jobId) => (
              <span
                key={jobId}
                className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
              >
                Job #{jobId}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="mt-5 rounded-xl bg-violet-50 p-4">
        <div className="mb-2 flex items-center gap-2">
          <GraduationCap size={18} className="text-violet-600" />

          <h4 className="font-bold text-slate-900">
            Learning Path
          </h4>
        </div>

        {Array.isArray(learningPath) ? (
          learningPath.length > 0 ? (
            <ol className="list-inside list-decimal space-y-2 text-sm text-slate-700">
              {learningPath.map((step, index) => (
                <li key={index}>{String(step)}</li>
              ))}
            </ol>
          ) : (
            <p className="text-sm text-slate-500">
              No learning path available.
            </p>
          )
        ) : (
          <p className="whitespace-pre-wrap text-sm leading-7 text-slate-700">
            {learningPath || 'No learning path available.'}
          </p>
        )}
      </div>

      {typeof recommendation.resource_url === 'string' &&
        /^https?:\/\//i.test(recommendation.resource_url) && (
          <a
            href={recommendation.resource_url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-700"
          >
            <BookOpen size={16} />
            Open Learning Resource
            <ExternalLink size={15} />
          </a>
        )}
    </article>
  )
}

export default function CandidateSkillGapAnalysis() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [priorityFilter, setPriorityFilter] = useState('ALL')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadSkillGap() {
      try {
        const response = await getSkillGapAnalysis({
          signal: controller.signal,
        })

        if (controller.signal.aborted) return

        setData(response)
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

    loadSkillGap()

    return () => controller.abort()
  }, [reloadKey])

  function handleRefresh() {
    if (loading) return

    setLoading(true)
    setError('')
    setReloadKey((previous) => previous + 1)
  }

  const skillGap = data?.skill_gap

  const recommendations = Array.isArray(
    skillGap?.recommendations
  )
    ? skillGap.recommendations
    : []

  const filteredRecommendations =
    priorityFilter === 'ALL'
      ? recommendations
      : recommendations.filter(
          (item) =>
            String(item.priority).toUpperCase() === priorityFilter
        )

  const totalJobs = skillGap?.total_jobs_analyzed ?? 0

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 pb-8">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-violet-600">
            Candidate Workspace
          </p>

          <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
            Skill Gap Analysis
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Discover missing skills, understand learning priorities,
            and improve your job readiness.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={loading ? 'animate-spin' : ''}
          />
          Refresh
        </button>
      </div>

      {/* Error */}
      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {/* Loading */}
      {loading ? (
        <div className="flex items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-12 text-slate-500">
          <LoaderCircle size={22} className="animate-spin" />
          Loading skill gap analysis...
        </div>
      ) : skillGap ? (
        <>
          {/* Summary */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <SummaryCard
              label="Jobs Analyzed"
              value={skillGap.total_jobs_analyzed}
              icon={Target}
            />

            <SummaryCard
              label="Missing Skills"
              value={skillGap.total_missing_skills}
              icon={TrendingUp}
            />

            <SummaryCard
              label="High Priority"
              value={skillGap.high_priority_count}
              icon={AlertCircle}
            />

            <SummaryCard
              label="Medium Priority"
              value={skillGap.medium_priority_count}
              icon={BookOpen}
            />
          </div>

          {/* Low Priority Summary */}
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
            <CheckCircle2 size={18} className="text-emerald-600" />
            Low priority skills:
            <strong>{skillGap.low_priority_count ?? 0}</strong>
          </div>

          {/* Backend Message */}
          {data?.message && (
            <div className="rounded-xl border border-violet-100 bg-violet-50 p-4 text-sm text-violet-800">
              {data.message}
            </div>
          )}

          {/* No Job Analyses */}
          {totalJobs === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
              <Target
                size={36}
                className="mx-auto text-violet-500"
              />

              <h2 className="mt-4 text-lg font-bold text-slate-900">
                No Job Analyses Yet
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Analyze your resume against active jobs to
                generate personalized skill recommendations.
              </p>
            </div>
          ) : recommendations.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
              <CheckCircle2
                size={36}
                className="mx-auto text-emerald-600"
              />

              <h2 className="mt-4 text-lg font-bold text-slate-900">
                No Missing Skills Detected
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Your latest job analyses did not identify any
                missing skills.
              </p>
            </div>
          ) : (
            <>
              {/* Priority Filter */}
              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      Learning Recommendations
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      Prioritized by how frequently skills are
                      missing across analyzed jobs.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {PRIORITIES.map((priority) => (
                      <button
                        key={priority}
                        type="button"
                        onClick={() => setPriorityFilter(priority)}
                        aria-pressed={priorityFilter === priority}
                        className={`rounded-lg px-3 py-2 text-xs font-bold transition ${
                          priorityFilter === priority
                            ? 'bg-violet-600 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {priority === 'ALL'
                          ? 'All Skills'
                          : priority}
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              {/* Recommendations */}
              {filteredRecommendations.length > 0 ? (
                <div className="grid gap-5 lg:grid-cols-2">
                  {filteredRecommendations.map((recommendation) => (
                    <RecommendationCard
                      key={recommendation.skill}
                      recommendation={recommendation}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                  No skills found for this priority.
                </div>
              )}
            </>
          )}
        </>
      ) : !error ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500">
          No skill gap data available.
        </div>
      ) : null}
    </div>
  )
}
