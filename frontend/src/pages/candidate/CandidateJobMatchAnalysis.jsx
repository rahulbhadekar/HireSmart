
import { useEffect, useState } from 'react'
import {
  AlertCircle,
  BarChart3,
  BrainCircuit,
  BriefcaseBusiness,
  CheckCircle2,
  FileSearch,
  FileText,
  LoaderCircle,
  RefreshCw,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react'

import { getMyResumes } from '@/services/resumeService'
import { getActiveJobs } from '@/services/jobService'
import { analyzeResumeForJob } from '@/services/jobMatchService'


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

function getSkillLabel(skill) {
  if (typeof skill === 'string') return skill

  if (skill && typeof skill === 'object') {
    return String(skill.name || skill.skill || skill.title || '')
  }

  return ''
}

function SkillList({
  skills,
  emptyMessage,
  variant = 'success',
}) {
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

  const variants = {
    success: 'bg-emerald-50 text-emerald-700',
    warning: 'bg-amber-50 text-amber-700',
    violet: 'bg-violet-100 text-violet-700',
  }

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((skill, index) => (
        <span
          key={`${skill}-${index}`}
          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
            variants[variant] || variants.success
          }`}
        >
          {skill}
        </span>
      ))}
    </div>
  )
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


// ==========================================
// Candidate Job Match Analysis
// ==========================================

export default function CandidateJobMatchAnalysis() {
  const [resumes, setResumes] = useState([])
  const [jobs, setJobs] = useState([])

  const [selectedResumeId, setSelectedResumeId] = useState(null)
  const [selectedJobId, setSelectedJobId] = useState(null)

  const [loading, setLoading] = useState(true)
  const [analyzing, setAnalyzing] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)

  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')


  // ==========================================
  // Load Resumes and Active Jobs
  // ==========================================

  useEffect(() => {
    const controller = new AbortController()

    async function loadData() {
      try {
        const [resumeData, jobData] = await Promise.all([
          getMyResumes({ signal: controller.signal }),
          getActiveJobs({ signal: controller.signal }),
        ])

        if (controller.signal.aborted) return

        setResumes(resumeData)
        setJobs(jobData)

        setSelectedResumeId((previous) => {
          if (resumeData.some((resume) => resume.id === previous)) {
            return previous
          }

          const primary = resumeData.find(
            (resume) => resume.is_primary
          )

          return primary?.id ?? resumeData[0]?.id ?? null
        })

        setSelectedJobId((previous) => {
          if (jobData.some((job) => job.id === previous)) {
            return previous
          }

          return jobData[0]?.id ?? null
        })
      } catch (requestError) {
        if (controller.signal.aborted) return

        setError(getErrorMessage(requestError))
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadData()

    return () => controller.abort()
  }, [reloadKey])


  // ==========================================
  // Selection
  // ==========================================

  function handleResumeChange(event) {
    if (analyzing) return

    setSelectedResumeId(Number(event.target.value))
    setResult(null)
    setError('')
    setSuccess('')
  }

  function handleJobChange(event) {
    if (analyzing) return

    setSelectedJobId(Number(event.target.value))
    setResult(null)
    setError('')
    setSuccess('')
  }


  // ==========================================
  // Analyze Job Match
  // ==========================================

  async function handleAnalyze() {
    if (
      selectedResumeId === null ||
      selectedJobId === null ||
      loading ||
      analyzing
    ) {
      return
    }

    setAnalyzing(true)
    setError('')
    setSuccess('')
    setResult(null)

    try {
      const data = await analyzeResumeForJob(
        selectedResumeId,
        selectedJobId
      )

      setResult(data)

      setSuccess(
        data.message || 'Job match analysis completed successfully.'
      )
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setAnalyzing(false)
    }
  }


  // ==========================================
  // Refresh
  // ==========================================

  function handleRefresh() {
    if (loading || analyzing) return

    setLoading(true)
    setError('')
    setSuccess('')
    setResult(null)
    setReloadKey((previous) => previous + 1)
  }


  // ==========================================
  // Derived Data
  // ==========================================

  const selectedResume = resumes.find(
    (resume) => resume.id === selectedResumeId
  )

  const selectedJob = jobs.find(
    (job) => job.id === selectedJobId
  )

  const analysis = result?.analysis
  const statistics = result?.statistics
  const matchingDetails = result?.matching_details

  const matchedRequiredSkills =
    matchingDetails?.matched_required_skills ?? []

  const matchedOptionalSkills =
    matchingDetails?.matched_optional_skills ?? []

  const missingSkills = analysis?.missing_skills

  const matchScore =
    analysis?.match_score !== null &&
    analysis?.match_score !== undefined
      ? Number(analysis.match_score)
      : null

  const hasValidScore =
    matchScore !== null && Number.isFinite(matchScore)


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
            Job Match Analysis
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Compare your resume with job requirements and discover
            your matching and missing skills.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={loading || analyzing}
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


      {/* Resume and Job Selection */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
            <Target size={22} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Analyze Your Job Match
            </h2>
            <p className="text-sm text-slate-500">
              Select a resume and an active job to compare.
            </p>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-3 py-12 text-slate-500">
            <LoaderCircle size={20} className="animate-spin" />
            Loading resumes and jobs...
          </div>
        ) : (
          <div className="mt-6 space-y-5">
            <div className="grid gap-5 md:grid-cols-2">

              {/* Resume Selection */}
              <div>
                <label
                  htmlFor="match-resume"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Select Resume
                </label>

                <select
                  id="match-resume"
                  value={selectedResumeId ?? ''}
                  onChange={handleResumeChange}
                  disabled={analyzing || resumes.length === 0}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500 disabled:opacity-50"
                >
                  {resumes.length === 0 && (
                    <option value="">No resumes available</option>
                  )}

                  {resumes.map((resume) => (
                    <option key={resume.id} value={resume.id}>
                      {resume.original_filename}
                      {resume.is_primary ? ' (Primary)' : ''}
                    </option>
                  ))}
                </select>
              </div>

              {/* Job Selection */}
              <div>
                <label
                  htmlFor="match-job"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Select Job
                </label>

                <select
                  id="match-job"
                  value={selectedJobId ?? ''}
                  onChange={handleJobChange}
                  disabled={analyzing || jobs.length === 0}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500 disabled:opacity-50"
                >
                  {jobs.length === 0 && (
                    <option value="">No active jobs available</option>
                  )}

                  {jobs.map((job) => (
                    <option key={job.id} value={job.id}>
                      {job.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {selectedResume && (
              <p className="flex items-center gap-2 text-sm text-slate-500">
                <FileText size={16} />
                <span className="break-all">
                  {selectedResume.original_filename}
                </span>
              </p>
            )}

            {selectedJob && (
              <p className="flex items-center gap-2 text-sm text-slate-500">
                <BriefcaseBusiness size={16} />
                <span>{selectedJob.title}</span>
              </p>
            )}

            <button
              type="button"
              onClick={handleAnalyze}
              disabled={
                loading ||
                analyzing ||
                selectedResumeId === null ||
                selectedJobId === null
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

              {analyzing
                ? 'Analyzing Job Match...'
                : 'Analyze Job Match'}
            </button>

            {resumes.length === 0 && (
              <p className="text-sm text-amber-700">
                Upload a resume before running job match analysis.
              </p>
            )}

            {jobs.length === 0 && (
              <p className="text-sm text-amber-700">
                No active jobs are available for comparison.
              </p>
            )}
          </div>
        )}
      </section>


      {/* Analysis Results */}
      {analysis && (
        <>

          {/* Match Score */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
                <TrendingUp size={22} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Job Match Results
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {result?.job?.title || selectedJob?.title}
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                <p className="text-sm font-semibold text-slate-600">
                  Resume Match Score
                </p>

                <p className="mt-3 text-4xl font-bold text-violet-600">
                  {hasValidScore ? `${matchScore}%` : 'N/A'}
                </p>

                {hasValidScore && (
                  <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-violet-600 transition-all"
                      style={{
                        width: `${Math.max(
                          0,
                          Math.min(100, matchScore)
                        )}%`,
                      }}
                    />
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                <p className="text-sm font-semibold text-slate-600">
                  Match Category
                </p>

                <p className="mt-3 text-2xl font-bold text-slate-900">
                  {result?.match_category || 'Not available'}
                </p>

                <p className="mt-3 text-sm text-slate-500">
                  Analysis generated on{' '}
                  {formatDate(analysis.analyzed_at)}
                </p>
              </div>
            </div>
          </section>


          {/* Skills Comparison */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
                <BrainCircuit size={22} />
              </div>

              <h2 className="text-lg font-bold text-slate-900">
                Skills Comparison
              </h2>
            </div>

            {/* Extracted and Missing Skills */}
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 p-5">
                <h3 className="mb-4 font-bold text-slate-900">
                  Extracted Resume Skills
                </h3>

                <SkillList
                  skills={analysis.extracted_skills}
                  variant="violet"
                  emptyMessage="No resume skills detected."
                />
              </div>

              <div className="rounded-xl border border-slate-200 p-5">
                <h3 className="mb-4 font-bold text-slate-900">
                  Missing Job Skills
                </h3>

                <SkillList
                  skills={missingSkills}
                  variant="warning"
                  emptyMessage="No missing job skills detected."
                />
              </div>
            </div>

            {/* Matched Required and Optional Skills */}
            {matchingDetails && (
              <div className="mt-6 grid gap-5 md:grid-cols-2">

                {/* Matched Required Skills */}
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-5">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <h3 className="font-bold text-slate-900">
                      Matched Required Skills
                    </h3>

                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                      {matchingDetails.matched_required_count ?? 0}
                      {' / '}
                      {matchingDetails.total_required_skills ?? 0}
                    </span>
                  </div>

                  <SkillList
                    skills={matchedRequiredSkills}
                    emptyMessage="No required job skills matched."
                  />
                </div>

                {/* Matched Optional Skills */}
                <div className="rounded-xl border border-violet-200 bg-violet-50/40 p-5">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <h3 className="font-bold text-slate-900">
                      Matched Optional Skills
                    </h3>

                    <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-700">
                      {matchingDetails.matched_optional_count ?? 0}
                      {' / '}
                      {matchingDetails.total_optional_skills ?? 0}
                    </span>
                  </div>

                  <SkillList
                    skills={matchedOptionalSkills}
                    variant="violet"
                    emptyMessage="No optional job skills matched."
                  />
                </div>
              </div>
            )}
          </section>


          {/* Analysis Feedback */}
          {analysis.ai_feedback && (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
                  <FileSearch size={22} />
                </div>

                <h2 className="text-lg font-bold text-slate-900">
                  Analysis Feedback
                </h2>
              </div>

              <p className="mt-5 whitespace-pre-wrap text-sm leading-7 text-slate-600">
                {analysis.ai_feedback}
              </p>
            </section>
          )}


          {/* Resume Statistics */}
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
    </div>
  )
}
