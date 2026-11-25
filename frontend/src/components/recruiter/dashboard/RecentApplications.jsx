
import { Link } from 'react-router-dom'

import {
  Users,
  ArrowUpRight,
  Inbox,
  CalendarDays,
} from 'lucide-react'

const STATUS_STYLES = {
  APPLIED: 'bg-blue-50 text-blue-700',
  REVIEWING: 'bg-amber-50 text-amber-700',
  SHORTLISTED: 'bg-violet-50 text-violet-700',
  REJECTED: 'bg-rose-50 text-rose-700',
  HIRED: 'bg-emerald-50 text-emerald-700',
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

function getInitials(name = '') {

  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('') || 'C'
}

function ApplicationItem({ application }) {

  const status = application.status || 'UNKNOWN'

  const statusStyle =
    STATUS_STYLES[status] ||
    'bg-slate-100 text-slate-600'

  return (

    <div className="
      flex flex-col gap-4 rounded-xl
      border border-slate-100 p-4
      transition-colors hover:bg-slate-50
      sm:flex-row sm:items-center
      sm:justify-between
    ">

      <div className="
        flex min-w-0 items-center gap-3
      ">

        <div className="
          flex h-12 w-12 shrink-0
          items-center justify-center
          rounded-xl bg-indigo-50
          text-sm font-bold text-indigo-600
        ">

          {getInitials(
            application.candidate_name
          )}

        </div>

        <div className="min-w-0">

          <h3 className="
            truncate text-sm font-semibold
            text-slate-900
          ">

            {application.candidate_name}

          </h3>

          <p className="
            mt-1 truncate text-xs text-slate-500
          ">

            {application.job_title}

          </p>

          <p className="
            mt-2 flex items-center gap-1.5
            text-xs text-slate-400
          ">

            <CalendarDays size={13} />

            {formatDate(application.applied_at)}

          </p>

        </div>

      </div>

      <span className={`
        self-start rounded-full px-3 py-1.5
        text-xs font-semibold capitalize
        sm:self-auto ${statusStyle}
      `}>

        {status.toLowerCase().replaceAll('_', ' ')}

      </span>

    </div>

  )
}

export default function RecentApplications({
  applications = [],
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
            rounded-xl bg-blue-50 text-blue-600
          ">

            <Users size={22} />

          </div>

          <div>

            <h2 className="
              text-lg font-bold text-slate-900
            ">
              Recent Applications
            </h2>

            <p className="text-xs text-slate-500">
              Latest candidate applications
            </p>

          </div>

        </div>

        <Link
          to="/recruiter/applications"
          className="
            inline-flex items-center gap-1
            text-sm font-semibold text-indigo-600
            hover:text-indigo-800
          "
        >

          View All

          <ArrowUpRight size={15} />

        </Link>

      </div>

      {applications.length > 0 ? (

        <div className="mt-6 space-y-3">

          {applications.map((application) => (

            <ApplicationItem
              key={application.id}
              application={application}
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

            <Inbox size={30} />

          </div>

          <h3 className="
            mt-4 font-semibold text-slate-800
          ">
            No applications yet
          </h3>

          <p className="
            mt-2 max-w-xs text-sm
            leading-relaxed text-slate-500
          ">

            New candidate applications will
            appear here when they apply to your jobs.

          </p>

        </div>

      )}

    </section>

  )
}
