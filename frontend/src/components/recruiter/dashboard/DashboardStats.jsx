
import { Link } from 'react-router-dom'

import {
  BriefcaseBusiness,
  CircleCheck,
  Users,
  UserRoundCheck,
  UserRoundPlus,
  FileText,
  Archive,
  ArrowUpRight,
} from 'lucide-react'

const STAT_CARDS = [

  {
    key: 'total_jobs',
    label: 'Total Jobs',
    description: 'All posted jobs',
    icon: BriefcaseBusiness,
    color: 'bg-indigo-50 text-indigo-600',
    path: '/recruiter/jobs',
  },

  {
    key: 'active_jobs',
    label: 'Active Jobs',
    description: 'Currently hiring',
    icon: CircleCheck,
    color: 'bg-emerald-50 text-emerald-600',
    path: '/recruiter/jobs',
  },

  {
    key: 'total_applications',
    label: 'Total Applications',
    description: 'Applications received',
    icon: Users,
    color: 'bg-blue-50 text-blue-600',
    path: '/recruiter/applications',
  },

  {
    key: 'shortlisted_applications',
    label: 'Shortlisted',
    description: 'Shortlisted applications',
    icon: UserRoundCheck,
    color: 'bg-violet-50 text-violet-600',
    path: '/recruiter/shortlisted',
  },

  {
    key: 'hired_applications',
    label: 'Hired',
    description: 'Successful hires',
    icon: UserRoundPlus,
    color: 'bg-teal-50 text-teal-600',
    path: '/recruiter/applications',
  },

  {
    key: 'draft_jobs',
    label: 'Draft Jobs',
    description: 'Awaiting publication',
    icon: FileText,
    color: 'bg-amber-50 text-amber-600',
    path: '/recruiter/jobs',
  },

  {
    key: 'closed_jobs',
    label: 'Closed Jobs',
    description: 'Completed job listings',
    icon: Archive,
    color: 'bg-slate-100 text-slate-600',
    path: '/recruiter/jobs',
  },

]

function StatCard({
  item,
  value,
}) {

  const Icon = item.icon

  return (

    <Link
      to={item.path}
      className="
        group relative flex flex-col
        rounded-2xl border border-slate-200
        bg-white p-5 shadow-sm
        transition-all duration-200
        hover:-translate-y-0.5
        hover:border-indigo-200
        hover:shadow-md
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-indigo-500
      "
    >

      <div className="
        flex items-center justify-between
      ">

        <div className={`
          flex h-12 w-12 items-center
          justify-center rounded-xl
          ${item.color}
        `}>

          <Icon size={23} strokeWidth={1.8} />

        </div>

        <ArrowUpRight
          size={17}
          className="
            text-slate-300 transition-colors
            group-hover:text-indigo-600
          "
        />

      </div>

      <p className="
        mt-4 text-sm font-medium
        text-slate-500
      ">

        {item.label}

      </p>

      <p className="
        mt-1 text-3xl font-bold
        tracking-tight text-slate-900
        tabular-nums
      ">

        {Number(value ?? 0).toLocaleString('en-IN')}

      </p>

      <p className="
        mt-2 text-xs text-slate-400
      ">

        {item.description}

      </p>

    </Link>

  )
}

export default function DashboardStats({
  statistics = {},
}) {

  return (

    <section aria-label="Recruitment statistics">

      <div className="mb-4">

        <h2 className="
          text-lg font-bold text-slate-900
        ">

          Recruitment Overview

        </h2>

        <p className="
          mt-1 text-sm text-slate-500
        ">

          Monitor your key hiring metrics.

        </p>

      </div>

      <div className="
        grid grid-cols-1 gap-4
        sm:grid-cols-2
        xl:grid-cols-4
      ">

        {STAT_CARDS.map((item) => (

          <StatCard
            key={item.key}
            item={item}
            value={statistics[item.key]}
          />

        ))}

      </div>

    </section>

  )
}
