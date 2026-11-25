
export default function DashboardSkeleton() {

  return (

    <div
      role="status"
      aria-label="Loading candidate dashboard"
      className="space-y-6"
    >

      <span className="sr-only">
        Loading your dashboard...
      </span>

      <div
        aria-hidden="true"
        className="
          space-y-6
          motion-safe:animate-pulse
        "
      >

        {/* Welcome section skeleton */}

        <div className="
          rounded-2xl border
          border-violet-100
          bg-violet-50
          p-6 sm:p-8 lg:p-10
        ">

          <div className="
            h-6 w-36 rounded-full
            bg-violet-200
          "/>

          <div className="
            mt-5 h-9 w-3/4 max-w-md
            rounded-lg bg-violet-200
          "/>

          <div className="
            mt-4 h-4 w-full max-w-xl
            rounded bg-violet-100
          "/>

          <div className="
            mt-2 h-4 w-2/3 max-w-sm
            rounded bg-violet-100
          "/>

          <div className="
            mt-7 flex flex-wrap gap-3
          ">

            <div className="
              h-11 w-36 rounded-xl
              bg-violet-200
            "/>

            <div className="
              h-11 w-32 rounded-xl
              bg-violet-100
            "/>

          </div>

        </div>

        {/* Statistics cards skeleton */}

        <div className="
          grid grid-cols-1 gap-4
          sm:grid-cols-2
          xl:grid-cols-4
        ">

          {Array.from({ length: 4 }).map(
            (_, index) => (

              <div

                key={index}

                className="
                  rounded-2xl border
                  border-slate-200
                  bg-white p-5
                "
              >

                <div className="
                  h-12 w-12 rounded-xl
                  bg-slate-100
                "/>

                <div className="
                  mt-5 h-9 w-20 rounded-lg
                  bg-slate-200
                "/>

                <div className="
                  mt-3 h-4 w-3/4 rounded
                  bg-slate-200
                "/>

                <div className="
                  mt-3 h-3 w-full rounded
                  bg-slate-100
                "/>

              </div>

            )
          )}

        </div>

      </div>

    </div>

  )
}
