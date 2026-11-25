
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import {
  ArrowRight,
  Sparkles,
  BriefcaseBusiness,
  AlertCircle,
  RefreshCw,
} from 'lucide-react'

import JobCard from '@/components/jobs/JobCard'
import JobCardSkeleton from '@/components/jobs/JobCardSkeleton'
import AnimatedSection from '@/components/ui/AnimatedSection'

import { getLatestJobs } from '@/services/jobService'
import { getApiErrorMessage } from '@/utils/apiError'


function LatestJobs() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retryCount, setRetryCount] = useState(0)


  // Fetch latest active jobs
  useEffect(() => {
    const controller = new AbortController()

    async function loadJobs() {
      try {
        const latestJobs = await getLatestJobs({
          limit: 6,
          signal: controller.signal,
        })

        if (!controller.signal.aborted) {
          setJobs(latestJobs)
        }

      } catch (requestError) {

        if (!controller.signal.aborted) {
          setError(
            getApiErrorMessage(requestError)
          )
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false)
        }

      }
    }

    loadJobs()

    return () => controller.abort()

  }, [retryCount])


  // Retry failed request
  function handleRetry() {
    setError('')
    setLoading(true)
    setRetryCount((previous) => previous + 1)
  }


  return (
    <section
      id="latest-jobs"
      aria-labelledby="latest-jobs-heading"
      className="
        relative isolate overflow-hidden
        border-y border-slate-100
        bg-slate-50/70
        py-16 sm:py-20 lg:py-24
      "
    >

      {/* Decorative Background Glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-48 -top-48 h-120 w-120
          rounded-full bg-violet-100/50
          blur-3xl
        "
      />


      <div className="relative mx-auto max-w-350 px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <AnimatedSection>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <div className="max-w-2xl">

              {/* Section Label */}
              <span
                className="
                  inline-flex items-center gap-2
                  rounded-full border border-violet-200
                  bg-violet-50 px-3.5 py-1.5
                  text-xs font-semibold text-violet-700
                "
              >

                <Sparkles size={15} />

                FRESH OPPORTUNITIES

              </span>


              {/* Heading */}
              <h2
                id="latest-jobs-heading"
                className="
                  mt-5 text-3xl font-bold
                  leading-tight tracking-tight
                  text-slate-900
                  sm:text-4xl lg:text-5xl
                "
              >

                Your next career move

                <span
                  className="
                    mt-1 block bg-linear-to-r
                    from-violet-600 to-indigo-600
                    bg-clip-text text-transparent
                  "
                >

                  starts here.

                </span>

              </h2>


              <p className="mt-4 text-sm leading-relaxed text-slate-500 sm:text-base">

                Discover the latest job opportunities
                and take the next step towards a
                meaningful professional career.

              </p>

            </div>


            {/* View All Jobs */}
            <Link
              to="/jobs"
              className="
                group inline-flex w-fit shrink-0
                items-center justify-center gap-2
                rounded-xl border border-violet-200
                bg-white px-5 py-3.5
                text-sm font-semibold text-violet-700
                shadow-sm transition-colors
                hover:border-violet-300
                hover:bg-violet-50
                focus-visible:outline-2
                focus-visible:outline-violet-600
              "
            >

              View All Jobs

              <ArrowRight
                size={17}
                className="
                  transition-transform
                  motion-safe:group-hover:translate-x-1
                "
              />

            </Link>

          </div>

        </AnimatedSection>


        {/* Job Listing Area */}
        <div
          className="mt-10"
          aria-busy={loading}
        >

          {/* Loading State */}
          {loading && (

            <>
              <p role="status" className="sr-only">

                Loading latest job opportunities.

              </p>

              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

                {Array.from(
                  { length: 3 },
                  (_, index) => (

                    <JobCardSkeleton key={index} />

                  )
                )}

              </div>
            </>

          )}


          {/* Error State */}
          {!loading && error && (

            <div
              className="
                rounded-2xl border border-slate-200
                bg-white px-6 py-14 text-center
                shadow-sm
              "
            >

              <div
                className="
                  mx-auto flex h-16 w-16
                  items-center justify-center
                  rounded-2xl bg-red-50
                  text-red-500
                "
              >

                <AlertCircle size={30} />

              </div>


              <h3 className="mt-5 text-xl font-bold text-slate-900">

                Unable to load jobs

              </h3>

              <p
                role="alert"
                className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-500"
              >

                {error}

              </p>


              <button
                type="button"
                onClick={handleRetry}
                className="
                  mx-auto mt-6 inline-flex
                  items-center gap-2 rounded-xl
                  bg-violet-600 px-5 py-3
                  text-sm font-semibold text-white
                  transition-colors
                  hover:bg-violet-700
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-violet-600
                "
              >

                <RefreshCw size={16} />

                Try Again

              </button>

            </div>

          )}


          {/* Empty State */}
          {!loading && !error && jobs.length === 0 && (

            <AnimatedSection>

              <div
                className="
                  rounded-2xl border border-dashed
                  border-violet-200 bg-white
                  px-6 py-14 text-center
                "
              >

                <div
                  className="
                    mx-auto flex h-18 w-18
                    items-center justify-center
                    rounded-2xl bg-violet-50
                    text-violet-600
                  "
                >

                  <BriefcaseBusiness size={32} />

                </div>


                <h3 className="mt-5 text-xl font-bold text-slate-900">

                  New opportunities are on the way

                </h3>

                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-500">

                  There are no active job openings
                  available right now.
                  Check back soon for new opportunities.

                </p>


                <Link
                  to="/jobs"
                  className="
                    mt-6 inline-flex
                    items-center gap-2
                    rounded-xl border border-violet-200
                    px-5 py-3 text-sm font-semibold
                    text-violet-700
                    transition-colors hover:bg-violet-50
                  "
                >

                  Explore Jobs

                  <ArrowRight size={16} />

                </Link>

              </div>

            </AnimatedSection>

          )}


          {/* Successful Job Listings */}
          {!loading && !error && jobs.length > 0 && (

            <>

              {/* Available Jobs Indicator */}
              <div className="mb-6 flex items-center justify-between gap-3">

                <div className="flex items-center gap-2.5">

                  <span className="relative flex h-2.5 w-2.5">

                    <span
                      className="
                        absolute inline-flex h-full w-full
                        rounded-full bg-emerald-400
                        opacity-75 motion-safe:animate-ping
                      "
                    />

                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />

                  </span>


                  <p role="status" className="text-sm font-medium text-slate-600">

                    {jobs.length} latest{' '}
                    {jobs.length === 1
                      ? 'opportunity'
                      : 'opportunities'}

                  </p>

                </div>

                <span className="text-xs text-slate-400">

                  Recently posted

                </span>

              </div>


              {/* Job Cards Grid */}
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

                {jobs.map((job, index) => (

                  <AnimatedSection
                    key={job.id}
                    delay={Math.min(index * 0.08, 0.4)}
                  >

                    <JobCard job={job} />

                  </AnimatedSection>

                ))}

              </div>

            </>

          )}

        </div>

      </div>

    </section>
  )
}

export default LatestJobs
