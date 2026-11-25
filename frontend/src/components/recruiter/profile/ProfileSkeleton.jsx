
function SkeletonBlock({ className = '' }) {

  return (
    <div
      className={`rounded-lg bg-slate-200 ${className}`}
    />
  )

}


export default function ProfileSkeleton() {

  return (

    <div
      role="status"
      aria-label="Loading recruiter profile"
      aria-busy="true"
      className="space-y-6 animate-pulse"
    >

      <span className="sr-only">
        Loading recruiter profile...
      </span>

      {/* Profile Header Skeleton */}

      <div className="
        rounded-3xl bg-slate-200
        p-6 sm:p-8 lg:p-10
      ">

        <div className="mb-7 flex justify-between gap-4">

          <SkeletonBlock className="h-7 w-36 bg-slate-300" />

          <SkeletonBlock className="h-7 w-28 bg-slate-300" />

        </div>

        <div className="
          flex flex-col gap-5
          sm:flex-row sm:items-center
        ">

          <SkeletonBlock className="
            h-24 w-24 shrink-0
            rounded-3xl bg-slate-300
          " />

          <div className="flex-1 space-y-3">

            <SkeletonBlock className="h-4 w-36 bg-slate-300" />

            <SkeletonBlock className="h-8 w-3/4 max-w-64 bg-slate-300" />

            <SkeletonBlock className="h-4 w-2/3 max-w-56 bg-slate-300" />

            <SkeletonBlock className="h-3 w-32 bg-slate-300" />

          </div>

          <SkeletonBlock className="h-11 w-32 bg-slate-300" />

        </div>

      </div>


      {/* Information Cards Skeleton */}

      <div className="grid gap-6 xl:grid-cols-3">

        <div className="space-y-6 xl:col-span-2">

          {[0, 1].map(card => (

            <div
              key={card}
              className="
                rounded-2xl border border-slate-200
                bg-white p-6
              "
            >

              <div className="mb-6 flex items-center gap-3">

                <SkeletonBlock className="h-11 w-11" />

                <div className="flex-1 space-y-2">

                  <SkeletonBlock className="h-5 w-40 max-w-full" />

                  <SkeletonBlock className="h-3 w-56 max-w-full" />

                </div>

              </div>

              <div className="grid gap-3 sm:grid-cols-2">

                {Array.from({ length: 6 }, (_, index) => (

                  <SkeletonBlock
                    key={index}
                    className="h-20 w-full"
                  />

                ))}

              </div>

            </div>

          ))}

        </div>

        <div className="space-y-6">

          {[0, 1].map(card => (

            <div
              key={card}
              className="
                space-y-4 rounded-2xl
                border border-slate-200
                bg-white p-6
              "
            >

              <SkeletonBlock className="h-6 w-40 max-w-full" />

              <SkeletonBlock className="h-24 w-full" />

              <SkeletonBlock className="h-16 w-full" />

              <SkeletonBlock className="h-16 w-full" />

            </div>

          ))}

        </div>

      </div>

    </div>

  )

}
