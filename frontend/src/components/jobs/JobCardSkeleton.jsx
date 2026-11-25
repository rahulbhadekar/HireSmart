
function JobCardSkeleton() {
  return (
    <article
      aria-hidden="true"
      className="
        h-full rounded-2xl border
        border-slate-200 bg-white
        p-5 sm:p-6
        motion-safe:animate-pulse
      "
    >

      {/* Header */}
      <div className="flex items-start gap-3">

        <div className="h-13 w-13 shrink-0 rounded-2xl bg-slate-200" />

        <div className="min-w-0 flex-1 space-y-3 pt-1">

          <div className="h-4 w-11/12 rounded-md bg-slate-200" />

          <div className="h-3 w-3/5 rounded-md bg-slate-100" />

        </div>

      </div>


      {/* Location */}
      <div className="mt-5 h-3 w-3/4 rounded-md bg-slate-100" />


      {/* Job Type */}
      <div className="mt-4 flex gap-2">

        <div className="h-7 w-21 rounded-lg bg-slate-100" />

        <div className="h-7 w-18 rounded-lg bg-slate-100" />

      </div>


      {/* Salary and Experience */}
      <div className="mt-5 grid grid-cols-2 gap-3">

        {[0, 1].map((item) => (

          <div
            key={item}
            className="space-y-3 rounded-xl bg-slate-50 p-3"
          >

            <div className="h-2.5 w-20 max-w-full rounded bg-slate-200" />

            <div className="h-4 w-24 max-w-full rounded bg-slate-200" />

          </div>

        ))}

      </div>


      {/* Description */}
      <div className="mt-5 space-y-3">

        <div className="h-3 w-full rounded-md bg-slate-100" />

        <div className="h-3 w-11/12 rounded-md bg-slate-100" />

        <div className="h-3 w-3/4 rounded-md bg-slate-100" />

      </div>


      {/* Skills */}
      <div className="mt-5">

        <div className="h-3 w-24 rounded-md bg-slate-200" />

        <div className="mt-3 flex flex-wrap gap-2">

          <div className="h-7 w-16 rounded-lg bg-slate-100" />

          <div className="h-7 w-22 rounded-lg bg-slate-100" />

          <div className="h-7 w-14 rounded-lg bg-slate-100" />

        </div>

      </div>


      {/* Footer */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">

        <div className="h-3 w-26 rounded-md bg-slate-100" />

        <div className="h-9 w-28 rounded-xl bg-slate-200" />

      </div>

    </article>
  )
}

export default JobCardSkeleton
