
import { Link } from 'react-router-dom'

import {
  BriefcaseBusiness,
  ArrowUpRight,
  MapPin,
  Users,
  CalendarDays,
  PlusCircle,
} from 'lucide-react'

const JOB_STATUS_STYLES = {
  ACTIVE: 'bg-emerald-50 text-emerald-700',
  CLOSED: 'bg-rose-50 text-rose-700',
  DRAFT: 'bg-amber-50 text-amber-700',
}

function formatLabel(value = '') {

  return value
    .toLowerCase()
    .replaceAll('_', ' ')
    .replace(/\b\w/g, (letter) =>
      letter.toUpperCase()
    )
}

function formatDate(value) {

  if (!value) return 'Not available'

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return 'Not available'
  }

  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function JobItem({ job }) {

  const status = job.status || 'UNKNOWN'

  const statusStyle =
    JOB_STATUS_STYLES[status] ||
    'bg-slate-100 text-slate-600'

  return (

    <div className="
      rounded-xl border border-slate-100
      p-4 transition-colors hover:bg-slate-50
    ">

      <div className="
        flex items-start justify-between gap-3
      ">

        <div className="
          flex min-w-0 items-start gap-3
        ">

          <div className="
            flex h-12 w-12 shrink-0
            items-center justify-center
            rounded-xl bg-indigo-50
            text-indigo-600
          ">

            <BriefcaseBusiness size={22} />

          </div>

          <div className="min-w-0">

            <h3 className="
              break-words text-sm
              font-semibold text-slate-900
            ">

              {job.title}

            </h3>

            <p className="
              mt-1 text-xs text-slate-500
            ">

              {job.company_name}

            </p>

            <div className="
              mt-2 flex flex-wrap gap-2
            ">

              <span className="
                rounded-md bg-slate-100
                px-2 py-1 text-xs text-slate-600
              ">

                {formatLabel(job.job_type)}

              </span>

              <span className="
                rounded-md bg-indigo-50
                px-2 py-1 text-xs text-indigo-600
              ">

                {formatLabel(job.work_mode)}

              </span>

            </div>

          </div>

        </div>

        <span className={`
          shrink-0 rounded-full px-3 py-1.5
          text-xs font-semibold ${statusStyle}
        `}>

          {formatLabel(status)}

        </span>

      </div>

      <div className="
        mt-4 flex flex-wrap items-center
        gap-x-4 gap-y-2 border-t
        border-slate-100 pt-3
        text-xs text-slate-500
      ">

        <span className="flex items-center gap-1.5">

          <MapPin size={14} />

          {job.location || 'Not specified'}

        </span>

        <span className="flex items-center gap-1.5">

          <Users size={14} />

          {job.total_applications ?? 0} Applications

        </span>

        <span className="flex items-center gap-1.5">

          <CalendarDays size={14} />

          {formatDate(job.created_at)}

        </span>

      </div>

    </div>

  )
}

export default function RecentJobs({
  jobs = [],
}) {

  return (

    <section className="
      h-full rounded-2xl border
      border-slate-200 bg-white
      p-5 shadow-sm sm:p-6
    ">

      <div className="
        flex flex-wrap items-start
        justify-between gap-3
      ">

        <div className="flex items-center gap-3">

          <div className="
            flex h-11 w-11 shrink-0
            items-center justify-center
            rounded-xl bg-violet-50
            text-violet-600
          ">

            <BriefcaseBusiness size={22} />

          </div>

          <div>

            <h2 className="
              text-lg font-bold text-slate-900
            ">
              Recent Job Postings
            </h2>

            <p className="text-xs text-slate-500">
              Your latest recruitment opportunities
            </p>

          </div>

        </div>

        <Link
          to="/recruiter/jobs"
          className="
            inline-flex items-center gap-1
            text-sm font-semibold text-indigo-600
            hover:text-indigo-800
          "
        >

          Manage Jobs

          <ArrowUpRight size={15} />

        </Link>

      </div>

      {jobs.length > 0 ? (

        <div className="mt-6 space-y-3">

          {jobs.map((job) => (

            <JobItem
              key={job.id}
              job={job}
            />

          ))}

        </div>

      ) : (

        <div className="
          flex flex-col items-center
          justify-center px-4 py-12 text-center
        ">

          <div className="
            flex h-16 w-16 items-center
            justify-center rounded-2xl
            bg-slate-100 text-slate-400
          ">

            <BriefcaseBusiness size={30} />

          </div>

          <h3 className="
            mt-4 font-semibold text-slate-800
          ">
            No jobs posted yet
          </h3>

          <p className="
            mt-2 max-w-xs text-sm
            leading-relaxed text-slate-500
          ">

            Create your first job posting
            and start discovering talented candidates.

          </p>

          <Link
            to="/recruiter/post-job"
            className="
              mt-5 inline-flex items-center
              gap-2 rounded-xl bg-indigo-600
              px-4 py-2.5 text-sm font-semibold
              text-white hover:bg-indigo-700
            "
          >

            <PlusCircle size={17} />

            Post Your First Job

          </Link>

        </div>

      )}

    </section>

  )
}
