
import { Link } from 'react-router-dom'

import {
  Zap,
  PlusCircle,
  BriefcaseBusiness,
  ClipboardList,
  BrainCircuit,
  UserRoundCheck,
  Building2,
  ArrowUpRight,
} from 'lucide-react'

const QUICK_ACTIONS = [
  {
    title: 'Post a Job',
    description: 'Create a new job opportunity',
    icon: PlusCircle,
    path: '/recruiter/post-job',
    color: 'bg-indigo-50 text-indigo-600',
  },
  {
    title: 'Manage Jobs',
    description: 'Manage your job listings',
    icon: BriefcaseBusiness,
    path: '/recruiter/jobs',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'Applications',
    description: 'Review candidate applications',
    icon: ClipboardList,
    path: '/recruiter/applications',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    title: 'AI Candidate Matching',
    description: 'Discover relevant talent',
    icon: BrainCircuit,
    path: '/recruiter/candidate-matching',
    color: 'bg-violet-50 text-violet-600',
  },
  {
    title: 'Shortlisted Candidates',
    description: 'Manage shortlisted talent',
    icon: UserRoundCheck,
    path: '/recruiter/shortlisted',
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    title: 'Company Management',
    description: 'Manage your employer profile',
    icon: Building2,
    path: '/recruiter/company',
    color: 'bg-cyan-50 text-cyan-600',
  },
]

export default function QuickActions() {

  return (

    <section className="
      rounded-2xl border border-slate-200
      bg-white p-5 shadow-sm sm:p-6
    ">

      <div className="flex items-center gap-3">

        <div className="
          flex h-11 w-11 shrink-0
          items-center justify-center
          rounded-xl bg-amber-50 text-amber-600
        ">

          <Zap size={22} />

        </div>

        <div>

          <h2 className="
            text-lg font-bold text-slate-900
          ">
            Quick Actions
          </h2>

          <p className="text-xs text-slate-500">
            Access your recruitment tools
          </p>

        </div>

      </div>

      <div className="
        mt-6 grid grid-cols-1 gap-4
        sm:grid-cols-2 xl:grid-cols-3
      ">

        {QUICK_ACTIONS.map((action) => {

          const Icon = action.icon

          return (

            <Link
              key={action.path}
              to={action.path}
              className="
                group rounded-xl border
                border-slate-200 p-4
                transition-all duration-200
                hover:-translate-y-0.5
                hover:border-indigo-200
                hover:bg-slate-50
                hover:shadow-sm
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-indigo-500
              "
            >

              <div className="
                flex items-center justify-between
              ">

                <div className={`
                  flex h-11 w-11 items-center
                  justify-center rounded-xl
                  ${action.color}
                `}>

                  <Icon size={22} />

                </div>

                <ArrowUpRight
                  size={17}
                  className="
                    text-slate-300
                    group-hover:text-indigo-600
                  "
                />

              </div>

              <h3 className="
                mt-4 text-sm font-semibold
                text-slate-900
              ">

                {action.title}

              </h3>

              <p className="
                mt-1 text-xs leading-relaxed
                text-slate-500
              ">

                {action.description}

              </p>

            </Link>

          )

        })}

      </div>

    </section>

  )
}
