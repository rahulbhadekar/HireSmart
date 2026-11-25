
import { Link } from 'react-router-dom'

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'

import {
  ArrowRight,
  ChartPie,
  ClipboardList,
} from 'lucide-react'

import DashboardSectionCard from './DashboardSectionCard'


// Application status configuration

const STATUS_CONFIG = [
  {
    key: 'applied',
    label: 'Applied',
    color: '#3b82f6',
  },
  {
    key: 'reviewing',
    label: 'Reviewing',
    color: '#f59e0b',
  },
  {
    key: 'shortlisted',
    label: 'Shortlisted',
    color: '#8b5cf6',
  },
  {
    key: 'rejected',
    label: 'Rejected',
    color: '#ef4444',
  },
  {
    key: 'hired',
    label: 'Hired',
    color: '#10b981',
  },
]


function getCount(value) {

  const number = Number(value)

  if (!Number.isFinite(number)) {
    return 0
  }

  return Math.max(0, number)

}


export default function ApplicationOverview({
  applicationSummary,
}) {

  const summary = applicationSummary ?? {}

  const totalApplications = getCount(
    summary.total_applications
  )

  const statuses = STATUS_CONFIG.map(
    (status) => ({

      ...status,

      value: getCount(
        summary[status.key]
      ),

    })
  )

  // Only positive values are used in the chart.
  // All statuses remain visible in the legend.

  const chartData = statuses.filter(
    (status) => status.value > 0
  )

  const hasApplications =
    totalApplications > 0


  return (

    <DashboardSectionCard

      title="Application Overview"

      description="Track your job application progress."

      icon={ChartPie}

      className="h-full"

      action={

        <Link

          to="/candidate/applications"

          className="
            inline-flex items-center gap-1
            text-sm font-semibold
            text-violet-600
            hover:text-violet-800
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-violet-500
          "

        >

          View All

          <ArrowRight
            size={15}
            aria-hidden="true"
          />

        </Link>

      }

    >

      {hasApplications ? (

        <>

          {/* Donut Chart */}

          <div
            className="relative h-56 w-full"
            role="img"
            aria-label={`Application status chart showing ${totalApplications} total applications`}
          >

            <ResponsiveContainer
              width="100%"
              height="100%"
            >

              <PieChart>

                <Pie

                  data={chartData}

                  dataKey="value"

                  nameKey="label"

                  cx="50%"

                  cy="50%"

                  innerRadius={66}

                  outerRadius={88}

                  paddingAngle={
                    chartData.length > 1
                      ? 3
                      : 0
                  }

                  stroke="none"

                  isAnimationActive={false}

                >

                  {chartData.map(
                    (entry) => (

                      <Cell

                        key={entry.key}

                        fill={entry.color}

                      />

                    )
                  )}

                </Pie>

                <Tooltip

                  formatter={(value) => [
                    value,
                    'Applications',
                  ]}

                  contentStyle={{

                    borderRadius: '12px',

                    border: '1px solid #e2e8f0',

                    fontSize: '12px',

                  }}

                />

              </PieChart>

            </ResponsiveContainer>


            {/* Center Summary */}

            <div className="
              pointer-events-none
              absolute inset-0
              flex flex-col
              items-center justify-center
            ">

              <span className="
                text-3xl font-bold
                tabular-nums text-slate-900
              ">

                {totalApplications}

              </span>

              <span className="
                mt-1 text-xs
                text-slate-500
              ">

                Applications

              </span>

            </div>

          </div>


          {/* Application Status Legend */}

          <div className="
            mt-4 grid grid-cols-1
            gap-3 sm:grid-cols-2
          ">

            {statuses.map(
              (status) => (

                <div

                  key={status.key}

                  className="
                    flex items-center
                    justify-between gap-3
                    rounded-lg
                    bg-slate-50 px-3 py-2.5
                  "

                >

                  <div className="
                    flex items-center gap-2
                  ">

                    <span

                      className="
                        h-2.5 w-2.5
                        shrink-0 rounded-full
                      "

                      style={{
                        backgroundColor:
                          status.color,
                      }}

                    />

                    <span className="
                      text-xs font-medium
                      text-slate-600
                    ">

                      {status.label}

                    </span>

                  </div>

                  <span className="
                    text-sm font-bold
                    tabular-nums
                    text-slate-900
                  ">

                    {status.value}

                  </span>

                </div>

              )
            )}

          </div>

        </>

      ) : (

        /* Empty State */

        <div className="
          flex min-h-64
          flex-col items-center
          justify-center text-center
        ">

          <div className="
            flex h-16 w-16
            items-center justify-center
            rounded-2xl bg-violet-50
            text-violet-600
          ">

            <ClipboardList
              size={30}
              aria-hidden="true"
            />

          </div>

          <h3 className="
            mt-4 font-semibold
            text-slate-900
          ">

            No applications yet

          </h3>

          <p className="
            mt-2 max-w-xs
            text-sm leading-relaxed
            text-slate-500
          ">

            Start exploring jobs and
            track your applications here.

          </p>

          <Link

            to="/jobs"

            className="
              mt-5 inline-flex min-h-10
              items-center gap-2
              rounded-lg bg-violet-600
              px-4 py-2
              text-sm font-semibold
              text-white
              hover:bg-violet-700
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-violet-500
              focus-visible:ring-offset-2
            "

          >

            Explore Jobs

            <ArrowRight
              size={16}
              aria-hidden="true"
            />

          </Link>

        </div>

      )}

    </DashboardSectionCard>

  )

}
