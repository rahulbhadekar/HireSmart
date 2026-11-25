
import { Link } from 'react-router-dom'

import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  ClipboardList,
} from 'lucide-react'

import DashboardSectionCard from './DashboardSectionCard'


// ==========================================
// Application Status Configuration
// ==========================================

const STATUS_STYLES = {
  APPLIED: {
    label: 'Applied',
    className: 'bg-blue-50 text-blue-700 ring-blue-200',
  },
  REVIEWING: {
    label: 'Reviewing',
    className: 'bg-amber-50 text-amber-700 ring-amber-200',
  },
  SHORTLISTED: {
    label: 'Shortlisted',
    className: 'bg-violet-50 text-violet-700 ring-violet-200',
  },
  REJECTED: {
    label: 'Rejected',
    className: 'bg-red-50 text-red-700 ring-red-200',
  },
  HIRED: {
    label: 'Hired',
    className: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  },
}


function formatApplicationDate(value) {
  if (!value) {
    return 'Date unavailable'
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return 'Date unavailable'
  }

  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date)
}


function getCompanyInitials(name) {
  if (!name || typeof name !== 'string') {
    return 'CO'
  }

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase()

  return initials || 'CO'
}


// ==========================================
// Recent Applications Component
// ==========================================

export default function RecentApplications({
  applications = [],
}) {
  const recentApplications = Array.isArray(applications)
    ? applications.slice(0, 5)
    : []

  return (
    <DashboardSectionCard
      title="Recent Applications"
      description="Your latest job application activity."
      icon={ClipboardList}
      action={
        <Link
          to="/candidate/applications"
          className="
            inline-flex min-h-10 items-center gap-1
            text-sm font-semibold text-violet-600
            transition-colors hover:text-violet-800
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-violet-500
          "
        >
          View All
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      }
    >
      {recentApplications.length === 0 ? (
        <div className="
          flex min-h-56 flex-col items-center
          justify-center text-center
        ">
          <div className="
            flex h-16 w-16 items-center
            justify-center rounded-2xl
            bg-violet-50 text-violet-600
          ">
            <BriefcaseBusiness
              size={30}
              aria-hidden="true"
            />
          </div>

          <h3 className="
            mt-4 font-semibold text-slate-900
          ">
            No applications yet
          </h3>

          <p className="
            mt-2 max-w-sm text-sm
            leading-relaxed text-slate-500
          ">
            When you apply for jobs, your latest
            applications will appear here.
          </p>

          <Link
            to="/jobs"
            className="
              mt-5 inline-flex min-h-10
              items-center gap-2 rounded-lg
              bg-violet-600 px-4 py-2
              text-sm font-semibold text-white
              transition-colors hover:bg-violet-700
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-violet-500
              focus-visible:ring-offset-2
            "
          >
            Explore Jobs
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <ul className="divide-y divide-slate-100">
          {recentApplications.map((application) => {
            const status =
              STATUS_STYLES[application.status] ?? {
                label: application.status || 'Unknown',
                className:
                  'bg-slate-50 text-slate-600 ring-slate-200',
              }

            const companyName =
              application.company_name || 'Company unavailable'

            const jobTitle =
              application.job_title || 'Job unavailable'

            const hasJobId =
              application.job_id !== null &&
              application.job_id !== undefined

            return (
              <li
                key={application.id}
                className="
                  flex flex-col gap-4 py-4
                  first:pt-0 last:pb-0
                  sm:flex-row sm:items-center
                  sm:justify-between
                "
              >
                <div className="
                  flex min-w-0 items-start gap-3
                ">
                  <div className="
                    flex h-12 w-12 shrink-0
                    items-center justify-center
                    rounded-xl bg-violet-50
                    text-sm font-bold text-violet-700
                  ">
                    {getCompanyInitials(companyName)}
                  </div>

                  <div className="min-w-0">
                    {hasJobId ? (
                      <Link
                        to={`/jobs/${application.job_id}`}
                        className="
                          font-semibold text-slate-900
                          transition-colors
                          hover:text-violet-700
                          focus-visible:outline-none
                          focus-visible:ring-2
                          focus-visible:ring-violet-500
                        "
                      >
                        {jobTitle}
                      </Link>
                    ) : (
                      <p className="
                        font-semibold text-slate-900
                      ">
                        {jobTitle}
                      </p>
                    )}

                    <p className="
                      mt-1 text-sm text-slate-600
                    ">
                      {companyName}
                    </p>

                    <p className="
                      mt-2 flex items-center gap-1.5
                      text-xs text-slate-500
                    ">
                      <CalendarDays
                        size={14}
                        aria-hidden="true"
                      />

                      Applied{' '}
                      {formatApplicationDate(
                        application.applied_at
                      )}
                    </p>
                  </div>
                </div>

                <div className="
                  shrink-0 self-start sm:self-center
                ">
                  <span
                    className={`
                      inline-flex items-center
                      rounded-full px-3 py-1.5
                      text-xs font-semibold
                      ring-1 ring-inset
                      ${status.className}
                    `}
                  >
                    {status.label}
                  </span>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </DashboardSectionCard>
  )
}
