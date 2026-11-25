
import { Link } from 'react-router-dom'

import {
  ChartNoAxesColumnIncreasing,
  ArrowUpRight,
  Users,
} from 'lucide-react'

const PIPELINE_STAGES = [
  {
    key: 'applied',
    label: 'Applied',
    color: 'bg-blue-500',
    dot: 'bg-blue-500',
  },
  {
    key: 'reviewing',
    label: 'Reviewing',
    color: 'bg-amber-500',
    dot: 'bg-amber-500',
  },
  {
    key: 'shortlisted',
    label: 'Shortlisted',
    color: 'bg-violet-500',
    dot: 'bg-violet-500',
  },
  {
    key: 'rejected',
    label: 'Rejected',
    color: 'bg-rose-500',
    dot: 'bg-rose-500',
  },
  {
    key: 'hired',
    label: 'Hired',
    color: 'bg-emerald-500',
    dot: 'bg-emerald-500',
  },
]

export default function RecruitmentPipeline({
  applicationSummary = {},
}) {

  const total = Number(
    applicationSummary.total_applications ?? 0
  )

  const hired = Number(
    applicationSummary.hired ?? 0
  )

  const hiringRate = total > 0
    ? ((hired / total) * 100).toFixed(1)
    : '0.0'

  return (

    <section className="
      h-full rounded-2xl border
      border-slate-200 bg-white
      p-5 shadow-sm sm:p-6
    ">

      {/* Header */}

      <div className="
        flex flex-wrap items-start
        justify-between gap-3
      ">

        <div className="flex items-center gap-3">

          <div className="
            flex h-11 w-11 shrink-0
            items-center justify-center
            rounded-xl bg-indigo-50
            text-indigo-600
          ">

            <ChartNoAxesColumnIncreasing size={22} />

          </div>

          <div>

            <h2 className="
              text-lg font-bold text-slate-900
            ">
              Recruitment Pipeline
            </h2>

            <p className="text-xs text-slate-500">
              Track your application stages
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

      {/* Summary */}

      <div className="
        mt-6 grid grid-cols-2 gap-3
      ">

        <div className="
          rounded-xl bg-slate-50 p-4
        ">

          <p className="
            text-xs font-medium text-slate-500
          ">
            Total Applications
          </p>

          <p className="
            mt-1 text-2xl font-bold text-slate-900
          ">
            {total.toLocaleString('en-IN')}
          </p>

        </div>

        <div className="
          rounded-xl bg-emerald-50 p-4
        ">

          <p className="
            text-xs font-medium text-emerald-700
          ">
            Hiring Rate
          </p>

          <p className="
            mt-1 text-2xl font-bold text-emerald-700
          ">
            {hiringRate}%
          </p>

        </div>

      </div>

      {/* Pipeline */}

      <div className="mt-7 space-y-5">

        {PIPELINE_STAGES.map((stage) => {

          const count = Number(
            applicationSummary[stage.key] ?? 0
          )

          const percentage = total > 0
            ? Math.min(100, (count / total) * 100)
            : 0

          return (

            <div key={stage.key}>

              <div className="
                mb-2 flex items-center
                justify-between gap-3
              ">

                <div className="
                  flex items-center gap-2
                ">

                  <span className={`
                    h-2.5 w-2.5 rounded-full
                    ${stage.dot}
                  `} />

                  <span className="
                    text-sm font-medium text-slate-700
                  ">
                    {stage.label}
                  </span>

                </div>

                <div className="
                  flex items-center gap-3
                ">

                  <span className="
                    text-xs text-slate-400
                  ">
                    {percentage.toFixed(0)}%
                  </span>

                  <span className="
                    min-w-6 text-right text-sm
                    font-bold text-slate-900
                  ">
                    {count}
                  </span>

                </div>

              </div>

              <div
                role="progressbar"
                aria-label={`${stage.label} applications`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(percentage)}
                className="
                  h-2.5 overflow-hidden
                  rounded-full bg-slate-100
                "
              >

                <div
                  className={`
                    h-full rounded-full
                    transition-all duration-700
                    ${stage.color}
                  `}
                  style={{
                    width: `${percentage}%`,
                  }}
                />

              </div>

            </div>

          )

        })}

      </div>

      {/* Empty State */}

      {total === 0 && (

        <div className="
          mt-6 flex items-center gap-3
          rounded-xl bg-slate-50 p-4
        ">

          <Users
            size={20}
            className="shrink-0 text-slate-400"
          />

          <p className="text-sm text-slate-500">
            Application statistics will appear here
            when candidates apply to your jobs.
          </p>

        </div>

      )}

    </section>

  )
}
