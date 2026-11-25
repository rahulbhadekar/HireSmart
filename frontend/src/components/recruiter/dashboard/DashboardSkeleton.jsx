
export default function DashboardSkeleton() {

  return (

    <div
      role="status"
      aria-label="Loading recruiter dashboard"
      className="
        space-y-6 motion-safe:animate-pulse
      "
    >

      <span className="sr-only">
        Loading recruiter dashboard...
      </span>

      {/* Welcome Banner Skeleton */}

      <div className="
        rounded-2xl bg-slate-200
        p-6 sm:p-8
      ">

        <div className="
          h-6 w-40 rounded-full bg-slate-300
        " />

        <div className="
          mt-5 h-9 w-3/4 max-w-sm
          rounded-lg bg-slate-300
        " />

        <div className="
          mt-4 h-4 w-full max-w-lg
          rounded bg-slate-300
        " />

        <div className="
          mt-3 h-4 w-2/3 max-w-md
          rounded bg-slate-300
        " />

        <div className="mt-7 flex gap-3">

          <div className="
            h-11 w-32 rounded-xl bg-slate-300
          " />

          <div className="
            h-11 w-40 rounded-xl bg-slate-300
          " />

        </div>

      </div>

      {/* Statistics Skeleton */}

      <div className="
        grid grid-cols-1 gap-4
        sm:grid-cols-2 xl:grid-cols-4
      ">

        {Array.from({ length: 7 }, (_, index) => (

          <div
            key={index}
            className="
              rounded-2xl border border-slate-200
              bg-white p-5
            "
          >

            <div className="
              h-12 w-12 rounded-xl bg-slate-200
            " />

            <div className="
              mt-4 h-4 w-28 rounded bg-slate-200
            " />

            <div className="
              mt-3 h-8 w-16 rounded bg-slate-200
            " />

            <div className="
              mt-3 h-3 w-32 rounded bg-slate-100
            " />

          </div>

        ))}

      </div>

      {/* Content Skeleton */}

      <div className="
        grid grid-cols-1 gap-6 xl:grid-cols-2
      ">

        {Array.from({ length: 2 }, (_, index) => (

          <div
            key={index}
            className="
              rounded-2xl border border-slate-200
              bg-white p-6
            "
          >

            <div className="
              h-6 w-44 rounded bg-slate-200
            " />

            <div className="mt-6 space-y-4">

              {Array.from({ length: 5 }, (_, row) => (

                <div
                  key={row}
                  className="
                    h-14 rounded-xl bg-slate-100
                  "
                />

              ))}

            </div>

          </div>

        ))}

      </div>

      {/* Bottom Section Skeleton */}

      <div className="
        rounded-2xl border border-slate-200
        bg-white p-6
      ">

        <div className="
          h-6 w-40 rounded bg-slate-200
        " />

        <div className="
          mt-6 grid grid-cols-1 gap-4
          sm:grid-cols-2 xl:grid-cols-3
        ">

          {Array.from({ length: 6 }, (_, index) => (

            <div
              key={index}
              className="
                h-28 rounded-xl bg-slate-100
              "
            />

          ))}

        </div>

      </div>

    </div>

  )
}
