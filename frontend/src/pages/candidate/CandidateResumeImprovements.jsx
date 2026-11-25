
import { useEffect, useState } from 'react'
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Lightbulb,
  LoaderCircle,
  RefreshCw,
  ShieldCheck,
  Target,
  TrendingUp,
} from 'lucide-react'

import { getMyResumes } from '@/services/resumeService'
import { getResumeImprovementSuggestions } from '@/services/resumeImprovementService'

const priorityStyles = {
  HIGH: 'bg-red-50 text-red-700 border-red-200',
  MEDIUM: 'bg-amber-50 text-amber-700 border-amber-200',
  LOW: 'bg-green-50 text-green-700 border-green-200',
}

const qualityStyles = {
  EXCELLENT: 'text-green-600',
  STRONG: 'text-blue-600',
  AVERAGE: 'text-amber-600',
  NEEDS_IMPROVEMENT: 'text-red-600',
}

function formatLabel(value) {
  return String(value ?? '')
    .replaceAll('_', ' ')
    .toLowerCase()
    .replace(/\b\w/g, (character) => character.toUpperCase())
}

function getErrorMessage(error) {
  const data = error?.response?.data

  if (typeof data?.detail === 'string') {
    return data.detail
  }

  if (typeof data?.message === 'string') {
    return data.message
  }

  if (typeof data?.resume === 'string') {
    return data.resume
  }

  if (Array.isArray(data?.resume)) {
    return data.resume.join(' ')
  }

  return error?.message || 'Something went wrong. Please try again.'
}

function StatCard({ label, value, icon: Icon }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm text-slate-500">{label}</span>
        <Icon className="h-5 w-5 text-indigo-500" />
      </div>

      <p className="text-2xl font-bold text-slate-900">
        {value ?? 0}
      </p>
    </div>
  )
}

export default function CandidateResumeImprovements() {
  const [resumes, setResumes] = useState([])
  const [selectedResumeId, setSelectedResumeId] = useState('')
  const [loadingResumes, setLoadingResumes] = useState(true)
  const [loadingReport, setLoadingReport] = useState(false)
  const [error, setError] = useState('')
  const [report, setReport] = useState(null)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadResumes() {
      setLoadingResumes(true)
      setError('')

      try {
        const response = await getMyResumes({
          signal: controller.signal,
        })

        if (controller.signal.aborted) return

        const items = Array.isArray(response)
          ? response
          : Array.isArray(response?.results)
            ? response.results
            : Array.isArray(response?.resumes)
              ? response.resumes
              : []

        setResumes(items)

        const primaryResume =
          items.find((resume) => resume.is_primary) || items[0]

        if (primaryResume) {
          setSelectedResumeId(String(primaryResume.id))
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(getErrorMessage(err))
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

  useEffect(() => {
    if (!selectedResumeId || refreshKey === 0) return

    const controller = new AbortController()

    async function loadReport() {
      setLoadingReport(true)
      setError('')
      setReport(null)

      try {
        const response = await getResumeImprovementSuggestions(
          selectedResumeId,
          { signal: controller.signal }
        )

        if (!controller.signal.aborted) {
          setReport(response.improvement_report)
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(getErrorMessage(err))
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoadingReport(false)
        }
      }
    }

    loadReport()

    return () => controller.abort()
  }, [selectedResumeId, refreshKey])

  function handleResumeChange(event) {
    setSelectedResumeId(event.target.value)
    setReport(null)
    setError('')
    setRefreshKey(0)
  }

  function handleGenerate() {
    if (!selectedResumeId || loadingReport) return

    setRefreshKey((current) => current + 1)
  }

  const statistics = report?.statistics || {}
  const strengths = Array.isArray(report?.strengths)
    ? report.strengths
    : []
  const suggestions = Array.isArray(report?.suggestions)
    ? report.suggestions
    : []
  const sectionChecks = Array.isArray(report?.section_checks)
    ? report.section_checks
    : []
  const actionVerbs = Array.isArray(report?.detected_action_verbs)
    ? report.detected_action_verbs
    : []

  const score = Math.max(
    0,
    Math.min(100, Number(report?.resume_quality_score) || 0)
  )

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
      {/* Page Header */}
      <div>
        <div className="mb-2 flex items-center gap-3">
          <div className="rounded-xl bg-indigo-100 p-3">
            <ClipboardCheck className="h-6 w-6 text-indigo-600" />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Resume Improvements
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Get actionable suggestions to improve your resume quality.
            </p>
          </div>
        </div>
      </div>

      {/* Resume Selection */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-slate-900">
          Select Your Resume
        </h2>

        <div className="flex flex-col gap-3 sm:flex-row">
          <select
            value={selectedResumeId}
            onChange={handleResumeChange}
            disabled={loadingResumes || loadingReport}
            className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none focus:border-indigo-500"
          >
            <option value="">
              {loadingResumes
                ? 'Loading resumes...'
                : 'Select a resume'}
            </option>

            {resumes.map((resume) => (
              <option key={resume.id} value={resume.id}>
                {resume.original_filename ||
                  `Resume #${resume.id}`}
                {resume.is_primary ? ' (Primary)' : ''}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleGenerate}
            disabled={
              !selectedResumeId ||
              loadingResumes ||
              loadingReport
            }
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loadingReport ? (
              <LoaderCircle className="h-4 w-4 animate-spin" />
            ) : report ? (
              <RefreshCw className="h-4 w-4" />
            ) : (
              <Lightbulb className="h-4 w-4" />
            )}

            {loadingReport
              ? 'Analyzing...'
              : report
                ? 'Refresh Report'
                : 'Get Improvements'}
          </button>
        </div>

        {!loadingResumes && resumes.length === 0 && !error && (
          <p className="mt-4 text-sm text-amber-700">
            No uploaded resumes found. Upload and analyze a resume first.
          </p>
        )}
      </div>

      {/* Error */}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <p className="text-sm">{error}</p>
        </div>
      )}

      {/* Loading */}
      {loadingReport && (
        <div className="flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white p-10">
          <LoaderCircle className="h-6 w-6 animate-spin text-indigo-600" />
          <span className="text-sm text-slate-600">
            Generating resume improvement report...
          </span>
        </div>
      )}

      {/* Initial Empty State */}
      {!report && !loadingReport && !error && resumes.length > 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <FileText className="mx-auto mb-4 h-12 w-12 text-slate-400" />
          <h3 className="text-lg font-semibold text-slate-800">
            Ready to improve your resume?
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            Select an analyzed resume and click Get Improvements.
          </p>
        </div>
      )}

      {/* Improvement Report */}
      {report && !loadingReport && (
        <>
          {/* Quality Score */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Overall Resume Quality
                </p>

                <div className="mt-2 flex items-end gap-2">
                  <span
                    className={`text-5xl font-bold ${
                      qualityStyles[report.quality_category] ||
                      'text-indigo-600'
                    }`}
                  >
                    {score}
                  </span>

                  <span className="pb-1 text-lg text-slate-400">
                    / 100
                  </span>
                </div>

                <p className="mt-2 text-sm font-semibold text-slate-700">
                  {formatLabel(report.quality_category)}
                </p>
              </div>

              <div className="w-full max-w-sm">
                <div className="mb-2 flex justify-between text-sm text-slate-500">
                  <span>Resume Quality Score</span>
                  <span>{score}%</span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-indigo-600 transition-all"
                    style={{ width: `${score}%` }}
                  />
                </div>

                {report.job_match_score != null && (
                  <p className="mt-3 text-sm text-slate-600">
                    Latest Job Match Score:{' '}
                    <strong>{report.job_match_score}%</strong>
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              label="Total Words"
              value={statistics.word_count}
              icon={FileText}
            />

            <StatCard
              label="Extracted Skills"
              value={statistics.extracted_skill_count}
              icon={Target}
            />

            <StatCard
              label="Action Verbs"
              value={statistics.action_verb_count}
              icon={TrendingUp}
            />

            <StatCard
              label="Suggestions"
              value={report.total_suggestions}
              icon={Lightbulb}
            />
          </div>

          {/* Strengths */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-green-600" />
              <h2 className="text-lg font-semibold text-slate-900">
                Resume Strengths
              </h2>
            </div>

            {strengths.length > 0 ? (
              <div className="space-y-3">
                {strengths.map((strength, index) => (
                  <div
                    key={`${strength}-${index}`}
                    className="flex items-start gap-3 rounded-lg bg-green-50 p-3"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
                    <p className="text-sm text-slate-700">
                      {strength}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">
                No strengths detected yet.
              </p>
            )}
          </div>

          {/* Suggestions */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-amber-500" />
                <h2 className="text-lg font-semibold text-slate-900">
                  Improvement Suggestions
                </h2>
              </div>

              <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-semibold text-indigo-700">
                {suggestions.length} Suggestions
              </span>
            </div>

            {suggestions.length > 0 ? (
              <div className="space-y-4">
                {suggestions.map((item, index) => (
                  <div
                    key={`${item.title}-${index}`}
                    className="rounded-xl border border-slate-200 p-4"
                  >
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                          priorityStyles[item.priority] ||
                          priorityStyles.LOW
                        }`}
                      >
                        {formatLabel(item.priority)} Priority
                      </span>

                      <span className="text-xs text-slate-500">
                        {formatLabel(item.category)}
                      </span>
                    </div>

                    <h3 className="font-semibold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.suggestion}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl bg-green-50 p-5 text-center">
                <CheckCircle2 className="mx-auto mb-2 h-8 w-8 text-green-600" />
                <p className="font-semibold text-green-800">
                  No improvement suggestions detected.
                </p>
              </div>
            )}
          </div>

          {/* Section Checks */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-semibold text-slate-900">
              Resume Section Analysis
            </h2>

            <div className="grid gap-3 sm:grid-cols-2">
              {sectionChecks.map((section) => (
                <div
                  key={section.section}
                  className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-4"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-800">
                      {section.section}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Weight: {section.weight} points
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      section.available
                        ? 'bg-green-50 text-green-700'
                        : 'bg-red-50 text-red-700'
                    }`}
                  >
                    {section.available ? 'Detected' : 'Missing'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Writing Insights */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-semibold text-slate-900">
              Writing & Achievement Insights
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">
                  Quantified Achievements
                </p>

                <p className="mt-2 text-2xl font-bold text-slate-900">
                  {statistics.quantified_achievement_count ?? 0}
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">
                  Missing Job Skills
                </p>

                <p className="mt-2 text-2xl font-bold text-slate-900">
                  {statistics.missing_skill_count ?? 0}
                </p>
              </div>
            </div>

            {actionVerbs.length > 0 && (
              <div className="mt-5">
                <p className="mb-3 text-sm font-semibold text-slate-700">
                  Detected Action Verbs
                </p>

                <div className="flex flex-wrap gap-2">
                  {actionVerbs.map((verb) => (
                    <span
                      key={verb}
                      className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700"
                    >
                      {verb}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-start gap-3 rounded-xl border border-indigo-100 bg-indigo-50 p-4">
            <ArrowRight className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />

            <p className="text-sm leading-relaxed text-indigo-800">
              Improve your resume using the suggestions above.
              After updating your resume, upload and analyze it
              again to generate a fresh quality report.
            </p>
          </div>
        </>
      )}
    </div>
  )
}
