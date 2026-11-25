
import { Link } from 'react-router-dom'

import {
  ArrowUpRight,
  Search,
  ScanText,
  Upload,
  UserRound,
  Zap,
} from 'lucide-react'

import DashboardSectionCard from './DashboardSectionCard'


const QUICK_ACTIONS = [
  {
    id: 'upload-resume',
    title: 'Upload Resume',
    description: 'Manage your professional resumes.',
    path: '/candidate/resumes',
    icon: Upload,
    color: 'blue',
  },
  {
    id: 'explore-jobs',
    title: 'Explore Jobs',
    description: 'Discover new career opportunities.',
    path: '/jobs',
    icon: Search,
    color: 'violet',
  },
  {
    id: 'update-profile',
    title: 'Update Profile',
    description: 'Keep your information up to date.',
    path: '/candidate/profile',
    icon: UserRound,
    color: 'emerald',
  },
  {
    id: 'analyze-resume',
    title: 'Analyze Resume',
    description: 'Review your resume insights.',
    path: '/candidate/resume-analysis',
    icon: ScanText,
    color: 'amber',
  },
]


const COLOR_STYLES = {
  blue: 'bg-blue-50 text-blue-600',
  violet: 'bg-violet-50 text-violet-600',
  emerald: 'bg-emerald-50 text-emerald-600',
  amber: 'bg-amber-50 text-amber-600',
}


export default function QuickActions() {

  return (

    <DashboardSectionCard

      title="Quick Actions"

      description="Your most useful career tools, one click away."

      icon={Zap}

      className="h-full"

    >

      <div className="
        grid grid-cols-1
        gap-3 sm:grid-cols-2
      ">

        {QUICK_ACTIONS.map((action) => {

          const Icon = action.icon

          return (

            <Link

              key={action.id}

              to={action.path}

              className="
                group flex min-h-36
                flex-col justify-between
                rounded-xl border
                border-slate-200
                bg-white p-4
                transition-all
                hover:border-violet-200
                hover:bg-violet-50/40
                hover:shadow-sm
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-violet-500
                focus-visible:ring-offset-2
              "

            >

              <div className="
                flex items-center
                justify-between gap-3
              ">

                <div className={`
                  flex h-11 w-11
                  items-center justify-center
                  rounded-xl
                  ${COLOR_STYLES[action.color]}
                `}>

                  <Icon

                    size={21}

                    aria-hidden="true"

                  />

                </div>

                <ArrowUpRight

                  size={17}

                  aria-hidden="true"

                  className="
                    text-slate-400
                    transition-colors
                    group-hover:text-violet-600
                  "

                />

              </div>


              <div className="mt-4">

                <h3 className="
                  text-sm font-semibold
                  text-slate-900
                ">

                  {action.title}

                </h3>

                <p className="
                  mt-1 text-xs
                  leading-relaxed
                  text-slate-500
                ">

                  {action.description}

                </p>

              </div>

            </Link>

          )

        })}

      </div>

    </DashboardSectionCard>

  )

}
