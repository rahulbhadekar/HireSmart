import { Link, useLocation } from 'react-router-dom'
import { Construction, ArrowLeft, PlusCircle } from 'lucide-react'
import {
  getRecruiterPageTitle,
  getRecruiterPageDescription,
} from '@/config/recruiterNavigation'
export default function RecruiterPlaceholderPage({
  title,
  description,
  notFound = false,
}) {
  const { pathname } = useLocation()
  const pageTitle = notFound
    ? 'Workspace Page Not Found'
    : title || getRecruiterPageTitle(pathname)
  const pageDescription = notFound
    ? 'The requested recruiter workspace page does not exist.'
    : description || getRecruiterPageDescription(pathname)
  const isDashboard =
    pathname.replace(/\/+$/, '') === '/recruiter/dashboard'
  return (
    <section className="flex flex-1 flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {pageTitle}
        </h2>
        <p className="mt-2 text-sm text-slate-500 sm:text-base">
          {pageDescription}
        </p>
      </div>
      <div className="flex flex-1 items-center justify-center py-10">
        <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8">
          <div className="mx-auto flex size-18 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <Construction size={32} aria-hidden="true" />
          </div>
          <h3 className="mt-6 text-xl font-bold text-slate-900">
            {notFound ? 'Page Not Found' : 'Coming Soon'}
          </h3>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-500">
            {notFound
              ? 'Return to your dashboard to continue.'
              : 'This recruiter workspace feature is currently under development.'}
          </p>
          <Link
            to={isDashboard ? '/recruiter/post-job' : '/recruiter/dashboard'}
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            {isDashboard ? (
              <>
                <PlusCircle size={18} />
                Post a Job
              </>
            ) : (
              <>
                <ArrowLeft size={18} />
                Back to Dashboard
              </>
            )}
          </Link>
        </div>
      </div>
    </section>
  )
}
