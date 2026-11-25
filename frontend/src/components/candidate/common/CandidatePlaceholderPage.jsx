
import {
  Link,
  useLocation,
} from 'react-router-dom'

import {
  Construction,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react'

import {
  getCandidatePageTitle,
  getCandidatePageDescription,
} from '@/config/candidateNavigation'


function CandidatePlaceholderPage({
  title,
  description = 'This workspace feature is currently under development.',
  notFound = false,
}) {
  const { pathname } = useLocation()

  const isDashboard =
    pathname.replace(/\/+$/, '') ===
    '/candidate/dashboard'

  const pageTitle = notFound
    ? 'Workspace Page Not Found'
    : getCandidatePageTitle(pathname)

  const pageDescription = notFound
    ? 'The requested candidate workspace page does not exist.'
    : getCandidatePageDescription(pathname)


  return (
    <section className="flex flex-1 flex-col gap-6">

      {/* Page Heading */}
      <div>

        <h1
          className="
            text-2xl font-bold
            tracking-tight text-slate-900
            sm:text-3xl
          "
        >
          {pageTitle}
        </h1>

        <p className="mt-2 text-sm text-slate-500 sm:text-base">
          {pageDescription}
        </p>

      </div>


      {/* Placeholder Content */}
      <div
        className="
          flex flex-1 items-center
          justify-center py-8
        "
      >
        <div
          className="
            w-full max-w-xl
            rounded-2xl border
            border-slate-200 bg-white
            px-5 py-10 text-center
            shadow-sm sm:px-8
          "
        >

          <div
            className="
              mx-auto flex size-16
              items-center justify-center
              rounded-2xl bg-violet-100
              text-violet-700
            "
          >
            <Construction
              size={30}
              aria-hidden="true"
            />
          </div>


          <h2
            className="
              mt-6 text-xl font-bold
              text-slate-900 sm:text-2xl
            "
          >
            {title || pageTitle}
          </h2>


          <p
            className="
              mx-auto mt-3 max-w-md
              text-sm leading-6
              text-slate-500
            "
          >
            {description}
          </p>


          <Link
            to={
              isDashboard
                ? '/jobs'
                : '/candidate/dashboard'
            }

            className="
              mt-7 inline-flex
              items-center justify-center
              gap-2 rounded-xl
              bg-violet-600 px-5 py-3
              text-sm font-semibold text-white
              transition-colors
              hover:bg-violet-700
              focus-visible:ring-2
              focus-visible:ring-violet-500
              focus-visible:ring-offset-2
              motion-reduce:transition-none
            "
          >
            {isDashboard ? (
              <>
                Explore Jobs

                <ArrowRight
                  size={17}
                  aria-hidden="true"
                />
              </>
            ) : (
              <>
                <ArrowLeft
                  size={17}
                  aria-hidden="true"
                />

                Back to Dashboard
              </>
            )}
          </Link>

        </div>
      </div>

    </section>
  )
}


export default CandidatePlaceholderPage
