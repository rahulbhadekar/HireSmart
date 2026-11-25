
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react'

import { ShieldCheck } from 'lucide-react'

import {
  getMatchingJobs,
  getJobMatchingReport,
  getCandidateMatchDetails,
} from '@/services/recruiterMatchingService'

import MatchingHeader from '@/components/recruiter/matching/MatchingHeader'
import JobSelector from '@/components/recruiter/matching/JobSelector'
import MatchingStats from '@/components/recruiter/matching/MatchingStats'
import MatchingFilters from '@/components/recruiter/matching/MatchingFilters'
import CandidateRankingList from '@/components/recruiter/matching/CandidateRankingList'
import CandidateMatchDetails from '@/components/recruiter/matching/CandidateMatchDetails'
import MatchingSkeleton from '@/components/recruiter/matching/MatchingSkeleton'
import MatchingError from '@/components/recruiter/matching/MatchingError'
import MatchingEmptyState from '@/components/recruiter/matching/MatchingEmptyState'

import '@/components/recruiter/matching/recruiterMatching.css'


// ==========================================
// Constants
// ==========================================

const GROUP_ORDER = [
  'complete',
  'partial',
  'insufficient',
  'not_applicable',
  'restricted',
]


// ==========================================
// Error Handling
// ==========================================

function getErrorMessage(error) {
  const status = error?.response?.status

  if (status === 401) {
    return 'Your session has expired. Please sign in again.'
  }

  if (status === 403) {
    return 'You do not have permission to access this information.'
  }

  if (status === 404) {
    return 'The requested job or applicant is unavailable.'
  }

  if (status === 400) {
    return 'The selected job contains invalid requirements.'
  }

  if (status >= 500) {
    return 'The server could not complete the matching request.'
  }

  if (!error?.response && error?.request) {
    return 'Unable to connect to the server. Please try again.'
  }

  return 'Unable to retrieve matching information. Please try again.'
}


// ==========================================
// Main Recruiter Matching Dashboard
// ==========================================

function RecruiterCandidateMatching() {

  // ========================================
  // Job State
  // ========================================

  const [jobs, setJobs] = useState([])
  const [selectedJobId, setSelectedJobId] = useState(null)
  const [jobsLoading, setJobsLoading] = useState(true)
  const [jobsError, setJobsError] = useState('')


  // ========================================
  // Matching Report State
  // ========================================

  const [report, setReport] = useState(null)
  const [reportLoading, setReportLoading] = useState(false)
  const [reportError, setReportError] = useState('')


  // ========================================
  // Candidate Details State
  // ========================================

  const [selectedCandidateId, setSelectedCandidateId] =
    useState(null)

  const [candidateDetails, setCandidateDetails] =
    useState(null)

  const [detailsLoading, setDetailsLoading] =
    useState(false)

  const [detailsError, setDetailsError] =
    useState('')


  // ========================================
  // Search and Filter State
  // ========================================

  const [searchQuery, setSearchQuery] = useState('')
  const [evaluationFilter, setEvaluationFilter] = useState('all')
  const [sortBy, setSortBy] = useState('rank')


  // ========================================
  // Refresh State
  // ========================================

  const [jobsRefreshKey, setJobsRefreshKey] = useState(0)
  const [reportRefreshKey, setReportRefreshKey] = useState(0)
  const [detailsRefreshKey, setDetailsRefreshKey] = useState(0)
  const [lastUpdated, setLastUpdated] = useState(null)


  // ========================================
  // Load Recruiter's Jobs
  // ========================================

  useEffect(() => {
    const controller = new AbortController()

    async function loadJobs() {
      setJobsLoading(true)
      setJobsError('')

      try {
        const data = await getMatchingJobs({
          signal: controller.signal,
        })

        if (controller.signal.aborted) {
          return
        }

        setJobs(data.jobs)

        setSelectedJobId((currentId) => {
          const existingJob = data.jobs.find(
            (job) => job.id === currentId
          )

          return existingJob
            ? existingJob.id
            : data.jobs[0]?.id ?? null
        })

        setReportRefreshKey(
          (previous) => previous + 1
        )

      } catch (error) {
        if (controller.signal.aborted) {
          return
        }

        setJobs([])
        setSelectedJobId(null)
        setReport(null)
        setLastUpdated(null)
        setJobsError(getErrorMessage(error))

      } finally {
        if (!controller.signal.aborted) {
          setJobsLoading(false)
        }
      }
    }

    loadJobs()

    return () => controller.abort()

  }, [jobsRefreshKey])


  // ========================================
  // Load Selected Job Matching Report
  // ========================================

  useEffect(() => {
    const controller = new AbortController()

    async function loadReport() {
      setReport(null)
      setReportError('')
      setLastUpdated(null)

      if (jobsLoading || jobsError || !selectedJobId) {
        setReportLoading(false)
        return
      }

      setReportLoading(true)

      try {
        const data = await getJobMatchingReport(
          selectedJobId,
          {
            signal: controller.signal,
          }
        )

        if (controller.signal.aborted) {
          return
        }

        setReport(data)
        setLastUpdated(new Date())

      } catch (error) {
        if (controller.signal.aborted) {
          return
        }

        setReport(null)
        setReportError(getErrorMessage(error))

      } finally {
        if (!controller.signal.aborted) {
          setReportLoading(false)
        }
      }
    }

    loadReport()

    return () => controller.abort()

  }, [
    selectedJobId,
    reportRefreshKey,
    jobsLoading,
    jobsError,
  ])


  // ========================================
  // Load Individual Candidate Details
  // ========================================

  useEffect(() => {
    const controller = new AbortController()

    async function loadDetails() {
      setCandidateDetails(null)
      setDetailsError('')

      if (
        jobsLoading ||
        jobsError ||
        reportLoading ||
        reportError ||
        !selectedJobId ||
        !selectedCandidateId ||
        report?.job_id !== selectedJobId
      ) {
        setDetailsLoading(false)
        return
      }

      setDetailsLoading(true)

      try {
        const data = await getCandidateMatchDetails(
          selectedJobId,
          selectedCandidateId,
          {
            signal: controller.signal,
          }
        )

        if (controller.signal.aborted) {
          return
        }

        setCandidateDetails(data.candidate)

      } catch (error) {
        if (controller.signal.aborted) {
          return
        }

        setCandidateDetails(null)
        setDetailsError(getErrorMessage(error))

      } finally {
        if (!controller.signal.aborted) {
          setDetailsLoading(false)
        }
      }
    }

    loadDetails()

    return () => controller.abort()

  }, [
    selectedJobId,
    selectedCandidateId,
    detailsRefreshKey,
    jobsLoading,
    jobsError,
    reportLoading,
    reportError,
    report,
  ])


  // ========================================
  // Selected Job
  // ========================================

  const selectedJob = useMemo(() => {
    return jobs.find(
      (job) => job.id === selectedJobId
    ) || null
  }, [jobs, selectedJobId])


  // ========================================
  // Flatten Candidate Groups
  // ========================================

  const allCandidates = useMemo(() => {
    if (!report || report.job_id !== selectedJobId) {
      return []
    }

    return GROUP_ORDER.flatMap(
      (group) => report.candidate_groups[group]
    )
  }, [report, selectedJobId])


  // ========================================
  // Search, Filter and Sort
  // ========================================

  const filteredCandidates = useMemo(() => {
    let candidates = [...allCandidates]

    const query = searchQuery.trim().toLowerCase()

    if (query) {
      candidates = candidates.filter(
        (candidate) =>
          String(candidate.candidate_id).includes(query) ||
          String(candidate.application_id).includes(query)
      )
    }

    if (evaluationFilter !== 'all') {
      candidates = candidates.filter(
        (candidate) =>
          candidate.evaluation_status === evaluationFilter
      )
    }

    if (sortBy === 'rank') {
      candidates.sort((a, b) => {
        const rankA = a.rank ?? Infinity
        const rankB = b.rank ?? Infinity

        if (rankA !== rankB) {
          return rankA - rankB
        }

        return a.application_id - b.application_id
      })
    }

    if (sortBy === 'newest') {
      candidates.sort((a, b) => {
        return (
          (Date.parse(b.applied_at) || 0) -
          (Date.parse(a.applied_at) || 0)
        ) || b.application_id - a.application_id
      })
    }

    if (sortBy === 'oldest') {
      candidates.sort((a, b) => {
        return (
          (Date.parse(a.applied_at) || 0) -
          (Date.parse(b.applied_at) || 0)
        ) || a.application_id - b.application_id
      })
    }

    return candidates

  }, [
    allCandidates,
    searchQuery,
    evaluationFilter,
    sortBy,
  ])


  // ========================================
  // Close Candidate Details
  // ========================================

  const handleCloseDetails = useCallback(() => {
    setSelectedCandidateId(null)
    setCandidateDetails(null)
    setDetailsError('')
    setDetailsLoading(false)
  }, [])


  // ========================================
  // Reset Filters
  // ========================================

  const handleResetFilters = useCallback(() => {
    setSearchQuery('')
    setEvaluationFilter('all')
    setSortBy('rank')
  }, [])


  // ========================================
  // Handle Job Selection
  // ========================================

  const handleJobChange = useCallback(
    (jobId) => {
      const nextJobId = Number(jobId)

      if (
        !Number.isSafeInteger(nextJobId) ||
        nextJobId <= 0 ||
        nextJobId === selectedJobId ||
        !jobs.some((job) => job.id === nextJobId)
      ) {
        return
      }

      setSelectedJobId(nextJobId)
      setReport(null)
      setReportError('')
      setReportLoading(true)
      setLastUpdated(null)

      handleCloseDetails()
      handleResetFilters()
    },
    [
      jobs,
      selectedJobId,
      handleCloseDetails,
      handleResetFilters,
    ]
  )


  // ========================================
  // Handle Candidate Selection
  // ========================================

  const handleCandidateSelect = useCallback(
    (candidateId) => {
      const nextCandidateId = Number(candidateId)

      if (
        !Number.isSafeInteger(nextCandidateId) ||
        nextCandidateId <= 0 ||
        !allCandidates.some(
          (candidate) =>
            candidate.candidate_id === nextCandidateId
        )
      ) {
        return
      }

      setCandidateDetails(null)
      setDetailsError('')
      setDetailsLoading(true)
      setSelectedCandidateId(nextCandidateId)

      setDetailsRefreshKey(
        (previous) => previous + 1
      )
    },
    [allCandidates]
  )


  // ========================================
  // Refresh Entire Dashboard
  // ========================================

  const handleRefresh = useCallback(() => {
    handleCloseDetails()

    setJobsLoading(true)
    setJobsError('')
    setReport(null)
    setReportError('')
    setLastUpdated(null)

    setJobsRefreshKey(
      (previous) => previous + 1
    )

  }, [handleCloseDetails])


  // ========================================
  // Retry Matching Report
  // ========================================

  const handleReportRetry = useCallback(() => {
    handleCloseDetails()

    setReport(null)
    setReportError('')
    setReportLoading(true)
    setLastUpdated(null)

    setReportRefreshKey(
      (previous) => previous + 1
    )

  }, [handleCloseDetails])


  // ========================================
  // Retry Candidate Details
  // ========================================

  const handleDetailsRetry = useCallback(() => {
    setCandidateDetails(null)
    setDetailsError('')
    setDetailsLoading(true)

    setDetailsRefreshKey(
      (previous) => previous + 1
    )
  }, [])


  // ========================================
  // Derived Dashboard State
  // ========================================

  const statistics =
    report?.job_id === selectedJobId
      ? report?.statistics
      : null

  const isRefreshing =
    jobsLoading || reportLoading

  const showResults =
    !jobsLoading &&
    !jobsError &&
    !reportLoading &&
    !reportError &&
    Boolean(statistics)

  const showDetails =
    showResults &&
    Boolean(selectedCandidateId) &&
    allCandidates.some(
      (candidate) =>
        candidate.candidate_id === selectedCandidateId
    )


  // ========================================
  // Dashboard Rendering
  // ========================================

  return (
    <div className="rcm-page">

      {/* Premium Dashboard Header */}

      <MatchingHeader
        isRefreshing={isRefreshing}
        onRefresh={handleRefresh}
      />


      {/* Jobs Loading */}

      {jobsLoading && (
        <MatchingSkeleton type="jobs" />
      )}


      {/* Jobs Error */}

      {!jobsLoading && jobsError && (
        <MatchingError
          title="Unable to Load Jobs"
          message={jobsError}
          onRetry={handleRefresh}
        />
      )}


      {/* No Jobs Available */}

      {!jobsLoading &&
        !jobsError &&
        jobs.length === 0 && (
          <MatchingEmptyState
            type="jobs"
            onAction={handleRefresh}
          />
        )}


      {/* Premium Job Selection */}

      {!jobsLoading &&
        !jobsError &&
        jobs.length > 0 && (
          <JobSelector
            jobs={jobs}
            selectedJobId={selectedJobId}
            selectedJob={selectedJob}
            onJobChange={handleJobChange}
          />
        )}


      {/* Matching Report Loading */}

      {!jobsLoading &&
        !jobsError &&
        reportLoading && (
          <MatchingSkeleton type="report" />
        )}


      {/* Matching Report Error */}

      {!jobsLoading &&
        !jobsError &&
        !reportLoading &&
        reportError && (
          <MatchingError
            title="Unable to Load Matching Report"
            message={reportError}
            onRetry={handleReportRetry}
          />
        )}


      {/* Matching Results */}

      {showResults && (
        <>
          <MatchingStats
            statistics={statistics}
          />

          {allCandidates.length === 0 ? (
            <MatchingEmptyState
              type="applicants"
              onAction={handleReportRetry}
            />
          ) : (
            <>
              <MatchingFilters
                searchQuery={searchQuery}
                evaluationFilter={evaluationFilter}
                sortBy={sortBy}
                totalCandidates={allCandidates.length}
                filteredCount={filteredCandidates.length}
                onSearchChange={setSearchQuery}
                onEvaluationChange={setEvaluationFilter}
                onSortChange={setSortBy}
                onReset={handleResetFilters}
              />

              {filteredCandidates.length === 0 ? (
                <MatchingEmptyState
                  type="filters"
                  onAction={handleResetFilters}
                />
              ) : (
                <CandidateRankingList
                  candidates={filteredCandidates}
                  totalCandidates={allCandidates.length}
                  selectedCandidateId={selectedCandidateId}
                  onViewDetails={handleCandidateSelect}
                  onResetFilters={handleResetFilters}
                />
              )}
            </>
          )}
        </>
      )}


      {/* Detailed Candidate Match Analysis */}

      {showDetails && (
        <CandidateMatchDetails
          candidateId={selectedCandidateId}
          candidate={candidateDetails}
          loading={detailsLoading}
          error={detailsError}
          onClose={handleCloseDetails}
          onRetry={handleDetailsRetry}
        />
      )}


      {/* Dashboard Footer */}

      <footer className="rcm-footer">
        <ShieldCheck size={16} />

        <span>
          {showResults && report?.disclaimer
            ? report.disclaimer
            : 'Matching results require human review.'}
        </span>

        {showResults && lastUpdated && (
          <span>
            Last updated: {lastUpdated.toLocaleTimeString()}
          </span>
        )}
      </footer>

    </div>
  )
}

export default RecruiterCandidateMatching
