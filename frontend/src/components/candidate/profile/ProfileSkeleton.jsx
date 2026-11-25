
function SkeletonLine({ width = 'w-full', height = 'h-4' }) {
  return (
    <div
      className={`${width} ${height} animate-pulse rounded-lg bg-slate-200`}
    />
  )
}

function SkeletonCard({ rows = 4 }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 animate-pulse rounded-xl bg-slate-200" />

        <SkeletonLine width="w-36" height="h-5" />
      </div>

      <div className="mt-6 space-y-5 border-t border-slate-100 pt-5">
        {Array.from({ length: rows }, (_, index) => (
          <div
            key={index}
            className="flex items-center gap-3"
          >
            <div className="h-9 w-9 shrink-0 animate-pulse rounded-lg bg-slate-100" />

            <div className="flex-1 space-y-2">
              <SkeletonLine width="w-24" height="h-3" />
              <SkeletonLine
                width={index % 2 === 0 ? 'w-3/4' : 'w-1/2'}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function ProfileSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading candidate profile"
      className="space-y-6"
    >
      {/* Profile Header Skeleton */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="h-44 animate-pulse bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 sm:h-52" />

        <div className="relative px-5 pb-7 pt-16 sm:px-8 sm:pt-20">
          {/* Avatar */}
          <div className="absolute -top-12 left-5 h-24 w-24 animate-pulse rounded-full border-4 border-white bg-slate-300 sm:left-8 sm:h-28 sm:w-28" />

          {/* Edit Button */}
          <div className="absolute right-5 top-5 sm:right-8">
            <SkeletonLine width="w-28" height="h-10" />
          </div>

          <div className="space-y-4">
            <SkeletonLine width="w-52" height="h-7" />
            <SkeletonLine width="w-3/4" />
            <SkeletonLine width="w-40" height="h-4" />

            <div className="flex flex-wrap gap-3 pt-2">
              <SkeletonLine width="w-24" height="h-9" />
              <SkeletonLine width="w-24" height="h-9" />
              <SkeletonLine width="w-24" height="h-9" />
            </div>
          </div>
        </div>
      </div>

      {/* About and Details Skeleton */}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <SkeletonCard rows={3} />
        <SkeletonCard rows={6} />
      </div>

      <span className="sr-only">
        Please wait while your profile is loading.
      </span>
    </div>
  )
}
