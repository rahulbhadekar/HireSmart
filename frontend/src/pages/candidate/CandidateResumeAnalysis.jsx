
import { useEffect, useState } from 'react'

import {
  AlertCircle,
  BarChart3,
  BrainCircuit,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  FileSearch,
  FileText,
  LoaderCircle,
  RefreshCw,
  Sparkles,
  Trash2,
} from 'lucide-react'

import { getMyResumes } from '@/services/resumeService'

import {
  analyzeResume,
  getResumeAnalysisHistory,
  getResumeAnalysisDetails,
  deleteResumeAnalysis,
} from '@/services/resumeAnalysisService'


// ==========================================
// Helpers
// ==========================================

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


function formatDate(value) {
  if (!value) return 'Unknown date'

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return 'Unknown date'
  }

  return date.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}


function getAnalysisTypeLabel(type) {
  if (type === 'JOB_SPECIFIC') {
    return 'Job-specific Analysis'
  }

  if (type === 'HISTORICAL_JOB_ANALYSIS') {
    return 'Historical Job Analysis'
  }

  return 'General Analysis'
}


function getSkillLabel(skill) {
  if (typeof skill === 'string') return skill

  if (skill && typeof skill === 'object') {
    return String(skill.name || skill.skill || skill.title || '')
  }

  return ''
}


function SkillList({ skills, emptyMessage }) {
  const items = Array.isArray(skills)
    ? skills.map(getSkillLabel).filter(Boolean)
    : []

  if (items.length === 0) {
    return (
      <p className="text-sm text-slate-500">
        {emptyMessage}
      </p>
    )
  }

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((skill, index) => (
        <span
          key={`${skill}-${index}`}
          className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700"
        >
          {skill}
        </span>
      ))}
    </div>
  )
}


// ==========================================
// Resume Analysis Page
// ==========================================

export default function CandidateResumeAnalysis() {
  const [resumes, setResumes] = useState([])
  const [selectedResumeId, setSelectedResumeId] = useState(null)

  const [loadingResumes, setLoadingResumes] = useState(true)
  const [loadingHistory, setLoadingHistory] = useState(false)
  const [analyzing, setAnalyzing] = useState(false)
  const [loadingDetailsId, setLoadingDetailsId] = useState(null)
  const [deletingId, setDeletingId] = useState(null)

  const [analysis, setAnalysis] = useState(null)
  const [statistics, setStatistics] = useState(null)
  const [history, setHistory] = useState([])
  const [historyCount, setHistoryCount] = useState(0)
  const [historyPage, setHistoryPage] = useState(1)

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  const busy =
    analyzing ||
    loadingDetailsId !== null ||
    deletingId !== null


  // ==========================================
  // Load Resumes
  // ==========================================

  useEffect(() => {
    const controller = new AbortController()

    async function loadResumes() {
      try {
        const data = await getMyResumes({
          signal: controller.signal,
        })

        if (controller.signal.aborted) return

        setResumes(data)

        setSelectedResumeId((previous) => {
          if (data.some((resume) => resume.id === previous)) {
            return previous
          }

          const primary = data.find((resume) => resume.is_primary)

          return primary?.id ?? data[0]?.id ?? null
        })
      } catch (requestError) {
        if (controller.signal.aborted) return

        setError(getErrorMessage(requestError))
      } finally {
        if (!controller.signal.aborted) {
          setLoadingResumes(false)
        }
      }
    }

    loadResumes()

    return () => controller.abort()
  }, [reloadKey])


  // ==========================================
  // Load Analysis History
  // ==========================================

    useEffect(() => {
      if (selectedResumeId === null) {
        return
      }

      const controller = new AbortController()

    async function loadHistory() {
      setLoadingHistory(true)
      

      try {
        const data = await getResumeAnalysisHistory(
          selectedResumeId,
          {
            page: historyPage,
            pageSize: 10,
            signal: controller.signal,
          }
        )

        if (controller.signal.aborted) return

        setHistory(data.results)
        setHistoryCount(data.count)
      } catch (requestError) {
        if (controller.signal.aborted) return

        setError(getErrorMessage(requestError))
      } finally {
        if (!controller.signal.aborted) {
          setLoadingHistory(false)
        }
      }
    }

    loadHistory()

    return () => controller.abort()
  }, [selectedResumeId, historyPage, reloadKey])


  // ==========================================
  // Resume Selection
  // ==========================================

  function handleResumeChange(event) {
    if (busy) return

    const id = Number(event.target.value)

    setSelectedResumeId(id)
    setHistoryPage(1)
    setHistory([])
    setHistoryCount(0)
    setAnalysis(null)
    setStatistics(null)
    setError('')
    setSuccess('')
  }


  // ==========================================
  // Analyze Resume
  // ==========================================

  async function handleAnalyze() {
    if (
      selectedResumeId === null ||
      loadingResumes ||
      loadingHistory ||
      busy
    ) {
      return
    }

    const resumeId = selectedResumeId

    setAnalyzing(true)
    setError('')
    setSuccess('')

    try {
      const data = await analyzeResume(resumeId)

      setAnalysis(data.analysis)
      setStatistics(data.statistics)

      setSuccess(
        data.message || 'Resume analyzed successfully.'
      )

      setHistoryPage(1)
      setReloadKey((previous) => previous + 1)
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setAnalyzing(false)
    }
  }


  // ==========================================
  // View Previous Analysis
  // ==========================================

  async function handleViewDetails(analysisId) {
    if (
      selectedResumeId === null ||
      loadingHistory ||
      busy
    ) {
      return
    }

    setLoadingDetailsId(analysisId)
    setError('')
    setSuccess('')

    try {
      const data = await getResumeAnalysisDetails(
        selectedResumeId,
        analysisId
      )

      setAnalysis(data)
      setStatistics(null)

      setSuccess('Analysis report loaded successfully.')
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setLoadingDetailsId(null)
    }
  }


  // ==========================================
  // Delete Analysis Report
  // ==========================================

  async function handleDeleteReport(analysisId) {
    if (
      selectedResumeId === null ||
      loadingHistory ||
      busy
    ) {
      return
    }

    const confirmed = window.confirm(
      'Are you sure you want to delete this analysis report?'
    )

    if (!confirmed) return

    setDeletingId(analysisId)
    setError('')
    setSuccess('')

    try {
      await deleteResumeAnalysis(
        selectedResumeId,
        analysisId
      )

      if (analysis?.id === analysisId) {
        setAnalysis(null)
        setStatistics(null)
      }

      if (history.length === 1 && historyPage > 1) {
        setHistoryPage((previous) => previous - 1)
      } else {
        setReloadKey((previous) => previous + 1)
      }

      setSuccess('Analysis report deleted successfully.')
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setDeletingId(null)
    }
  }


  // ==========================================
  // Refresh
  // ==========================================

  function handleRefresh() {
    if (loadingResumes || loadingHistory || busy) return

    setLoadingResumes(true)
    setError('')
    setSuccess('')
    setReloadKey((previous) => previous + 1)
  }


  const totalPages = Math.max(
    1,
    Math.ceil(historyCount / 10)
  )

  const selectedResume = resumes.find(
    (resume) => resume.id === selectedResumeId
  )


  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 pb-8">

      {/* Page Heading */}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-violet-600">
            Candidate Workspace
          </p>

          <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
            Resume Analysis
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Analyze your resume, discover skills and review previous reports.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={loadingResumes || loadingHistory || busy}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={loadingResumes ? 'animate-spin' : ''}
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


      {/* Resume Selection */}

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
            <FileSearch size={22} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Analyze Your Resume
            </h2>

            <p className="text-sm text-slate-500">
              Select an uploaded PDF to extract skills and resume statistics.
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="analysis-resume"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Select Resume
            </label>

            <select
              id="analysis-resume"
              value={selectedResumeId ?? ''}
              onChange={handleResumeChange}
              disabled={loadingResumes || loadingHistory || busy}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500 disabled:opacity-50"
            >
              {resumes.length === 0 && (
                <option value="">
                  No resumes available
                </option>
              )}

              {resumes.map((resume) => (
                <option
                  key={resume.id}
                  value={resume.id}
                >
                  {resume.original_filename}
                  {resume.is_primary ? ' (Primary)' : ''}
                </option>
              ))}
            </select>
          </div>

          {selectedResume && (
            <p className="flex items-center gap-2 text-sm text-slate-500">
              <FileText size={16} />
              <span className="break-all">
                {selectedResume.original_filename}
              </span>
            </p>
          )}

          <button
            type="button"
            onClick={handleAnalyze}
            disabled={
              selectedResumeId === null ||
              loadingResumes ||
              loadingHistory ||
              busy
            }
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-50"
          >
            {analyzing ? (
              <LoaderCircle
                size={17}
                className="animate-spin"
              />
            ) : (
              <Sparkles size={17} />
            )}

            {analyzing ? 'Analyzing Resume...' : 'Analyze Resume'}
          </button>
        </div>
      </section>


      {/* Analysis Results */}

      {analysis && (
        <>
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
                <BrainCircuit size={22} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Analysis Results
                </h2>

                <p className="text-sm text-slate-500">
                  Analyzed: {formatDate(analysis.analyzed_at)}
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 p-5">
                <h3 className="mb-4 font-bold text-slate-900">
                  Extracted Skills
                </h3>

                <SkillList
                  skills={analysis.extracted_skills}
                  emptyMessage="No skills detected in this resume."
                />
              </div>

              <div className="rounded-xl border border-slate-200 p-5">
                <h3 className="mb-4 font-bold text-slate-900">
                  Missing Skills
                </h3>

                <SkillList
                  skills={analysis.missing_skills}
                  emptyMessage="No missing skills recorded for this analysis."
                />
              </div>
            </div>

            {analysis.match_score !== null &&
              analysis.match_score !== undefined && (
                <div className="mt-5 rounded-xl border border-slate-200 p-5">
                  <h3 className="font-bold text-slate-900">
                    Job Match Score
                  </h3>

                  <p className="mt-2 text-3xl font-bold text-violet-600">
                    {analysis.match_score}%
                  </p>
                </div>
              )}

            {analysis.ai_feedback && (
              <div className="mt-5 rounded-xl border border-slate-200 p-5">
                <h3 className="font-bold text-slate-900">
                  Analysis Feedback
                </h3>

                <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-600">
                  {analysis.ai_feedback}
                </p>
              </div>
            )}
          </section>

          {statistics && (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
                  <BarChart3 size={22} />
                </div>

                <h2 className="text-lg font-bold text-slate-900">
                  Resume Statistics
                </h2>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    label: 'Words',
                    value: statistics.word_count,
                  },
                  {
                    label: 'Characters',
                    value: statistics.character_count,
                  },
                  {
                    label: 'Sections',
                    value: statistics.section_count,
                  },
                  {
                    label: 'Skills',
                    value: statistics.skill_count,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-5"
                  >
                    <p className="text-sm text-slate-500">
                      {item.label}
                    </p>

                    <p className="mt-2 text-2xl font-bold text-slate-900">
                      {item.value ?? 0}
                    </p>
                  </div>
                ))}
              </div>

              {Array.isArray(statistics.detected_sections) &&
                statistics.detected_sections.length > 0 && (
                  <div className="mt-5">
                    <h3 className="mb-3 font-bold text-slate-900">
                      Detected Sections
                    </h3>

                    <div className="flex flex-wrap gap-2">
                      {statistics.detected_sections.map((section) => (
                        <span
                          key={section}
                          className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700"
                        >
                          {section}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
            </section>
          )}
        </>
      )}


      {/* Analysis History */}

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Analysis History
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Previous analysis reports for the selected resume.
            </p>
          </div>

          <span className="rounded-full bg-violet-50 px-3 py-1 text-sm font-bold text-violet-700">
            {historyCount} Reports
          </span>
        </div>

        {loadingHistory ? (
          <div className="mt-8 flex items-center justify-center gap-3 py-12 text-slate-500">
            <LoaderCircle
              size={20}
              className="animate-spin"
            />
            Loading analysis history...
          </div>
        ) : history.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-10 text-center">
            <Clock3
              size={32}
              className="mx-auto text-slate-400"
            />

            <h3 className="mt-3 font-semibold text-slate-800">
              No analysis reports yet
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Analyze your resume to create your first report.
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-3">
            {history.map((report) => (
              <article
                key={report.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
                    <FileText size={20} />
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900">
                      {getAnalysisTypeLabel(report.analysis_type)}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {formatDate(report.analyzed_at)}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      {report.extracted_skill_count} skills detected
                    </p>

                    {report.job_title && (
                      <p className="mt-1 text-sm font-medium text-violet-600">
                        Job: {report.job_title}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleViewDetails(report.id)}
                    disabled={loadingHistory || busy}
                    className="inline-flex items-center gap-2 rounded-lg border border-violet-200 px-3 py-2 text-sm font-semibold text-violet-700 hover:bg-violet-50 disabled:opacity-50"
                  >
                    {loadingDetailsId === report.id ? (
                      <LoaderCircle
                        size={16}
                        className="animate-spin"
                      />
                    ) : (
                      <FileSearch size={16} />
                    )}
                    View Report
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeleteReport(report.id)}
                    disabled={loadingHistory || busy}
                    className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                  >
                    {deletingId === report.id ? (
                      <LoaderCircle
                        size={16}
                        className="animate-spin"
                      />
                    ) : (
                      <Trash2 size={16} />
                    )}
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {historyCount > 10 && (
          <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={() => setHistoryPage((page) => page - 1)}
              disabled={historyPage <= 1 || loadingHistory || busy}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 disabled:opacity-50"
            >
              <ChevronLeft size={16} />
              Previous
            </button>

            <span className="text-sm text-slate-500">
              Page {historyPage} of {totalPages}
            </span>

            <button
              type="button"
              onClick={() => setHistoryPage((page) => page + 1)}
              disabled={
                historyPage >= totalPages ||
                loadingHistory ||
                busy
              }
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 disabled:opacity-50"
            >
              Next
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </section>
    </div>
  )
}
