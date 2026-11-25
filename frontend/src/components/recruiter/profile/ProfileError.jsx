
import {
  AlertCircle,
  RefreshCw,
  ArrowLeft,
} from 'lucide-react'

import { Link } from 'react-router-dom'


export default function ProfileError({
  message = 'Unable to load your recruiter profile.',
  onRetry,
}) {

  return (

    <section
      role="alert"
      className="
        rounded-3xl border border-slate-200
        bg-white px-6 py-16
        text-center shadow-sm
      "
    >

      <div className="
        mx-auto flex h-20 w-20
        items-center justify-center
        rounded-3xl bg-red-50
        text-red-500
      ">

        <AlertCircle size={38} />

      </div>

      <h2 className="
        mt-6 text-xl font-bold
        text-slate-900 sm:text-2xl
      ">

        Unable to Load Profile

      </h2>

      <p className="
        mx-auto mt-3 max-w-md
        text-sm leading-relaxed
        text-slate-500
      ">

        {message}

      </p>

      <div className="
        mt-7 flex flex-wrap
        justify-center gap-3
      ">

        <button
          type="button"
          onClick={onRetry}
          className="
            inline-flex items-center gap-2
            rounded-xl bg-indigo-600
            px-5 py-3 text-sm font-semibold
            text-white transition-colors
            hover:bg-indigo-700
          "
        >

          <RefreshCw size={17} />

          Try Again

        </button>

        <Link
          to="/recruiter/dashboard"
          className="
            inline-flex items-center gap-2
            rounded-xl border border-slate-200
            px-5 py-3 text-sm font-semibold
            text-slate-700 hover:bg-slate-50
          "
        >

          <ArrowLeft size={17} />

          Dashboard

        </Link>

      </div>

    </section>

  )

}
