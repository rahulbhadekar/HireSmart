
import { useEffect, useState } from 'react'

import { RefreshCw } from 'lucide-react'

import {
  getRecruiterDashboard,
} from '@/services/recruiterDashboardService'

import DashboardWelcome from '@/components/recruiter/dashboard/DashboardWelcome'
import DashboardStats from '@/components/recruiter/dashboard/DashboardStats'
import RecruitmentPipeline from '@/components/recruiter/dashboard/RecruitmentPipeline'
import RecentApplications from '@/components/recruiter/dashboard/RecentApplications'
import RecentJobs from '@/components/recruiter/dashboard/RecentJobs'
import QuickActions from '@/components/recruiter/dashboard/QuickActions'
import DashboardSkeleton from '@/components/recruiter/dashboard/DashboardSkeleton'
import DashboardError from '@/components/recruiter/dashboard/DashboardError'

import '@/components/recruiter/dashboard/recruiterDashboard.css'


// ==========================================
// Dashboard Error Handler
// ==========================================

function getDashboardErrorMessage(error) {

  const status = error?.response?.status

  if (status === 401) {
    return 'Your session has expired. Please log in again.'
  }

  if (status === 403) {
    return 'You do not have permission to access this dashboard.'
  }

  if (status === 404) {
    return 'Your recruiter profile could not be found.'
  }

  if (status === 429) {
    return 'Too many requests. Please try again shortly.'
  }

  if (!error?.response) {
    return 'Unable to load dashboard data. Please check your connection and try again.'
  }

  return 'Something went wrong while loading your dashboard. Please try again.'
}


// ==========================================
// Recruiter Dashboard
// ==========================================

export default function RecruiterDashboard() {

  const [dashboard, setDashboard] = useState(null)

  const [isLoading, setIsLoading] = useState(true)

  const [isRefreshing, setIsRefreshing] = useState(false)

  const [error, setError] = useState('')

  const [lastUpdated, setLastUpdated] = useState(null)

  const [requestVersion, setRequestVersion] = useState(0)


  // ========================================
  // Fetch Dashboard Data
  // ========================================

  useEffect(() => {

    const controller = new AbortController()

    getRecruiterDashboard({
      signal: controller.signal,
    })

      .then((data) => {

        if (controller.signal.aborted) {
          return
        }

        setDashboard(data)

        setLastUpdated(new Date())

        setError('')

      })

      .catch((requestError) => {

        if (controller.signal.aborted) {
          return
        }

        const status =
          requestError?.response?.status

        if (
          status === 401 ||
          status === 403 ||
          status === 404
        ) {

          setDashboard(null)

          setLastUpdated(null)

        }

        setError(
          getDashboardErrorMessage(requestError)
        )

      })

      .finally(() => {

        if (controller.signal.aborted) {
          return
        }

        setIsLoading(false)

        setIsRefreshing(false)

      })

    return () => {
      controller.abort()
    }

  }, [requestVersion])


  // ========================================
  // Manual Refresh
  // ========================================

  function handleRefresh() {

    if (isLoading || isRefreshing) {
      return
    }

    setError('')

    if (dashboard) {
      setIsRefreshing(true)
    } else {
      setIsLoading(true)
    }

    setRequestVersion(
      (version) => version + 1
    )

  }


  // ========================================
  // Dashboard UI
  // ========================================

  return (

    <div
      className="
        recruiter-dashboard mx-auto
        w-full max-w-[1600px] space-y-6
      "
      aria-busy={isLoading || isRefreshing}
    >

      {/* Dashboard Header */}

      <div className="
        flex flex-col gap-4
        sm:flex-row sm:items-center
        sm:justify-between
      ">

        <div>

          <h1 className="
            text-2xl font-bold tracking-tight
            text-slate-900 sm:text-3xl
          ">

            Dashboard

          </h1>

          <p className="
            mt-1 text-sm text-slate-500
          ">

            Manage your recruitment activity
            and hiring performance.

          </p>

          {lastUpdated && (

            <p className="
              mt-2 text-xs text-slate-400
            ">

              Last updated{' '}

              {lastUpdated.toLocaleTimeString(
                'en-IN',
                {
                  hour: 'numeric',
                  minute: '2-digit',
                }
              )}

            </p>

          )}

        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={isLoading || isRefreshing}
          className="
            inline-flex min-h-11
            items-center justify-center
            gap-2 self-start rounded-xl
            border border-slate-200
            bg-white px-4 py-2.5
            text-sm font-semibold
            text-slate-700 shadow-sm
            transition hover:bg-slate-50
            disabled:cursor-not-allowed
            disabled:opacity-60
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-indigo-500
            sm:self-auto
          "
        >

          <RefreshCw
            size={17}
            aria-hidden="true"
            className={
              isRefreshing ? 'animate-spin' : ''
            }
          />

          {isRefreshing ? 'Refreshing...' : 'Refresh'}

        </button>

      </div>


      {/* Initial Loading */}

      {isLoading && !dashboard && (

        <DashboardSkeleton />

      )}


      {/* Error Handling */}

      {error && (

        <DashboardError
          message={error}
          onRetry={handleRefresh}
          isRetrying={isLoading || isRefreshing}
          hasPreviousData={Boolean(dashboard)}
        />

      )}


      {/* Dashboard Content */}

      {!isLoading && dashboard && (

        <div className="
          recruiter-dashboard-content space-y-6
        ">

          {/* Welcome Banner */}

          <DashboardWelcome
            recruiter={dashboard.recruiter}
            company={dashboard.company}
          />


          {/* Statistics Cards */}

          <DashboardStats
            statistics={dashboard.statistics}
          />


          {/* Pipeline and Applications */}

          <div className="
            grid grid-cols-1 items-stretch
            gap-6 xl:grid-cols-2
          ">

            <RecruitmentPipeline
              applicationSummary={
                dashboard.application_summary
              }
            />

            <RecentApplications
              applications={
                dashboard.recent_applications
              }
            />

          </div>


          {/* Recent Jobs */}

          <RecentJobs
            jobs={dashboard.recent_jobs}
          />


          {/* Quick Actions */}

          <QuickActions />

        </div>

      )}


      {/* Screen Reader Status */}

      <p
        role="status"
        aria-live="polite"
        className="sr-only"
      >

        {isRefreshing
          ? 'Refreshing dashboard data.'
          : isLoading
            ? 'Loading recruiter dashboard.'
            : error
              ? error
              : dashboard
                ? 'Dashboard loaded successfully.'
                : ''
        }

      </p>

    </div>

  )
}
