
import { Link } from 'react-router-dom'

import {
  ShieldAlert,
  Home,
  LayoutDashboard,
  ArrowRight,
  BriefcaseBusiness,
} from 'lucide-react'

import useAuth from '@/hooks/useAuth'
import { getDashboardPath } from '@/utils/authNavigation'

function ForbiddenPage() {
  const { user, isAuthenticated } = useAuth()

  const dashboardPath = getDashboardPath(user?.role)

  return (
    <main className="flex min-h-screen flex-col bg-slate-50">

      {/* Header */}
      <header className="border-b border-slate-200 bg-white">

        <div className="mx-auto flex max-w-7xl items-center px-6 py-5">

          <Link
            to="/"
            className="inline-flex items-center gap-3"
          >

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white">

              <BriefcaseBusiness className="h-5 w-5" />

            </div>

            <span className="text-xl font-bold text-slate-900">
              Hire<span className="text-violet-600">Smart</span>
            </span>

          </Link>

        </div>

      </header>

      {/* Error Content */}
      <section className="flex flex-1 items-center justify-center px-6 py-16">

        <div className="w-full max-w-xl text-center">

          <div className="mx-auto mb-8 flex h-28 w-28 items-center justify-center rounded-3xl border border-violet-100 bg-violet-50 shadow-lg shadow-violet-100">

            <ShieldAlert className="h-14 w-14 text-violet-600" />

          </div>

          <p className="text-7xl font-bold tracking-tight text-violet-600">
            403
          </p>

          <h1 className="mt-5 text-3xl font-bold text-slate-900 sm:text-4xl">
            Access denied
          </h1>

          <p className="mx-auto mt-4 max-w-md leading-relaxed text-slate-500">
            You do not have permission to access this page.
            Please return to your authorized workspace
            or explore the available opportunities.
          </p>

          {isAuthenticated && user && (

            <div className="mx-auto mt-7 max-w-sm rounded-xl border border-slate-200 bg-white p-4">

              <p className="text-sm text-slate-500">
                Your current account type
              </p>

              <p className="mt-1 font-semibold capitalize text-violet-700">
                {user.role.toLowerCase()}
              </p>

            </div>

          )}

          {/* Navigation Buttons */}
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">

            {isAuthenticated && dashboardPath !== '/' ? (

              <Link
                to={dashboardPath}
                replace
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-700"
              >

                <LayoutDashboard className="h-5 w-5" />

                Go to Dashboard

                <ArrowRight className="h-4 w-4" />

              </Link>

            ) : (

              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-700"
              >
                Sign in

                <ArrowRight className="h-4 w-4" />

              </Link>

            )}

            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:border-violet-300 hover:text-violet-600"
            >

              <Home className="h-5 w-5" />

              Back to Home

            </Link>

          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} HireSmart.
        All rights reserved.
      </footer>

    </main>
  )
}

export default ForbiddenPage
