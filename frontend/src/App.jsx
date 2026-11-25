import { Suspense } from 'react'

import AppRoutes from '@/routes/AppRoutes'


function PageLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="flex min-h-screen items-center justify-center bg-slate-50 px-4"
    >
      <div className="flex w-full max-w-sm flex-col items-center text-center">

        {/* HireSmart Branding */}

        <div className="relative flex h-20 w-20 items-center justify-center">

          <div className="absolute inset-0 rounded-full border-4 border-violet-100" />

          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-violet-600 border-r-indigo-500 motion-safe:animate-spin" />

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-xl font-extrabold text-white shadow-lg">

            H

          </div>

        </div>

        <h2 className="mt-7 text-2xl font-extrabold tracking-tight text-slate-900">

          Hire<span className="text-violet-600">Smart</span>

        </h2>

        <p className="mt-3 text-sm font-medium text-slate-500">

          Loading your experience...

        </p>

        {/* Loading Indicator */}

        <div className="mt-7 h-1.5 w-48 overflow-hidden rounded-full bg-violet-100">

          <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-violet-600 to-indigo-500 motion-safe:animate-pulse" />

        </div>

        <p className="mt-4 text-xs text-slate-400">

          Please wait a moment.

        </p>

      </div>
    </div>
  )
}


function App() {
  return (
    <Suspense fallback={<PageLoading />}>

      <AppRoutes />

    </Suspense>
  )
}


export default App