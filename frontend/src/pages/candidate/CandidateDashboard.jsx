
import { useEffect, useState } from 'react'

import {
  AlertCircle,
  RefreshCw,
} from 'lucide-react'

import { getCandidateDashboard } from '@/services/candidateService'

import DashboardWelcome from '@/components/candidate/dashboard/DashboardWelcome'
import DashboardStats from '@/components/candidate/dashboard/DashboardStats'
import DashboardSkeleton from '@/components/candidate/dashboard/DashboardSkeleton'

import ProfileCompletion from '@/components/candidate/dashboard/ProfileCompletion'
import ApplicationOverview from '@/components/candidate/dashboard/ApplicationOverview'
import RecentApplications from '@/components/candidate/dashboard/RecentApplications'
import ResumeIntelligence from '@/components/candidate/dashboard/ResumeIntelligence'
import QuickActions from '@/components/candidate/dashboard/QuickActions'


function getDashboardErrorMessage(error) {

  const status = error?.response?.status

  if (status === 401) {
    return 'Your session has expired. Please log in again.'
  }

  if (status === 403) {
    return 'You do not have permission to access this dashboard.'
  }

  if (status === 404) {
    return 'Your candidate profile could not be found.'
  }

  if (!error?.response) {
    return 'Unable to connect to the server. Please check your connection and try again.'
  }

  return 'Unable to load your dashboard. Please try again.'

}


export default function CandidateDashboard() {

  const [dashboard, setDashboard] = useState(null)

  const [isLoading, setIsLoading] = useState(true)

  const [isRefreshing, setIsRefreshing] = useState(false)

  const [error, setError] = useState('')

  const [lastUpdated, setLastUpdated] = useState(null)

  const [requestVersion, setRequestVersion] = useState(0)


  // Fetch dashboard data

  useEffect(() => {

    const controller = new AbortController()

    getCandidateDashboard({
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


  // Manual refresh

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

    setRequestVersion((version) => version + 1)

  }


  return (

    <div className="
      mx-auto w-full max-w-[1600px]
      space-y-6
    ">

      {/* Dashboard Header */}

      <div className="
        flex flex-col gap-4
        sm:flex-row
        sm:items-center
        sm:justify-between
      ">

        <div>

          <h1 className="
            text-2xl font-bold
            tracking-tight text-slate-900
            sm:text-3xl
          ">

            Overview

          </h1>

          <p className="
            mt-1 text-sm text-slate-500
          ">

            Your career journey at a glance.

          </p>

          {lastUpdated && (

            <p className="
              mt-2 text-xs text-slate-400
            ">

              Updated{' '}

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
            gap-2 self-start
            rounded-xl border
            border-slate-200
            bg-white px-4 py-2.5
            text-sm font-semibold
            text-slate-700 shadow-sm
            transition-colors
            hover:bg-slate-50
            disabled:cursor-not-allowed
            disabled:opacity-60
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-violet-500
            sm:self-auto
          "

        >

          <RefreshCw

            size={17}

            aria-hidden="true"

            className={
              isRefreshing
                ? 'animate-spin'
                : ''
            }

          />

          {isRefreshing
            ? 'Refreshing...'
            : 'Refresh'
          }

        </button>

      </div>


      {/* Initial Loading */}

      {isLoading && !dashboard && (

        <DashboardSkeleton />

      )}


      {/* Error Alert */}

      {error && (

        <div

          role="alert"

          className="
            flex flex-col gap-3
            rounded-xl border
            border-red-200
            bg-red-50 p-4
            sm:flex-row
            sm:items-center
            sm:justify-between
          "

        >

          <div className="
            flex items-start gap-3
          ">

            <AlertCircle

              size={20}

              aria-hidden="true"

              className="
                mt-0.5 shrink-0
                text-red-600
              "

            />

            <p className="
              text-sm font-medium
              text-red-800
            ">

              {error}

              {dashboard && (
                <span className="block mt-1 font-normal">
                  Showing your last successfully loaded data.
                </span>
              )}

            </p>

          </div>


          <button

            type="button"

            onClick={handleRefresh}

            disabled={isLoading || isRefreshing}

            className="
              inline-flex min-h-10
              shrink-0 items-center
              justify-center rounded-lg
              bg-white px-4 py-2
              text-sm font-semibold
              text-red-700
              ring-1 ring-red-200
              hover:bg-red-100
              disabled:opacity-60
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-red-500
            "

          >

            Try Again

          </button>

        </div>

      )}


      {/* Dashboard Content */}

      {!isLoading && dashboard && (

        <div className="space-y-6">

          {/* Welcome Banner */}

          <DashboardWelcome

            candidate={dashboard.candidate}

            profileCompletion={
              dashboard.profile_completion
            }

          />


          {/* Statistics Cards */}

          <DashboardStats

            statistics={dashboard.statistics}

          />


          {/* Profile & Applications */}

          <div className="
            grid grid-cols-1
            items-stretch gap-6
            xl:grid-cols-2
          ">

            <ProfileCompletion

              profileCompletion={
                dashboard.profile_completion
              }

            />

            <ApplicationOverview

              applicationSummary={
                dashboard.application_summary
              }

            />

          </div>


          {/* Recent Applications */}

          <RecentApplications

            applications={
              dashboard.recent_applications
            }

          />


          {/* Resume Intelligence & Quick Actions */}

          <div className="
            grid grid-cols-1
            items-stretch gap-6
            xl:grid-cols-2
          ">

            <ResumeIntelligence

              resumeIntelligence={
                dashboard.resume_intelligence
              }

            />

            <QuickActions />

          </div>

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
            ? 'Loading dashboard.'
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
