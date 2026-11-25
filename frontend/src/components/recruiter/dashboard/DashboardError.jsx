
import {
  AlertCircle,
  RefreshCw,
} from 'lucide-react'

export default function DashboardError({
  message,
  onRetry,
  isRetrying = false,
  hasPreviousData = false,
}) {

  return (

    <div
      role="alert"
      className="
        flex flex-col gap-4
        rounded-2xl border border-red-200
        bg-red-50 p-5
        sm:flex-row sm:items-center
        sm:justify-between
      "
    >

      <div className="flex items-start gap-3">

        <div className="
          flex h-11 w-11 shrink-0
          items-center justify-center
          rounded-xl bg-red-100 text-red-600
        ">

          <AlertCircle size={23} />

        </div>

        <div>

          <h3 className="
            text-sm font-bold text-red-800
          ">

            Unable to load dashboard

          </h3>

          <p className="
            mt-1 text-sm leading-relaxed
            text-red-700
          ">

            {message}

          </p>

          {hasPreviousData && (

            <p className="
              mt-2 text-xs text-red-600
            ">

              Showing your last successfully
              loaded dashboard data.

            </p>

          )}

        </div>

      </div>

      <button
        type="button"
        onClick={onRetry}
        disabled={isRetrying}
        className="
          inline-flex min-h-11 shrink-0
          items-center justify-center gap-2
          rounded-xl border border-red-200
          bg-white px-4 py-2.5 text-sm
          font-semibold text-red-700
          transition hover:bg-red-100
          disabled:cursor-not-allowed
          disabled:opacity-60
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-red-500
        "
      >

        <RefreshCw
          size={17}
          className={
            isRetrying ? 'animate-spin' : ''
          }
        />

        {isRetrying ? 'Retrying...' : 'Try Again'}

      </button>

    </div>

  )
}
