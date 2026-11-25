
import { Link } from 'react-router-dom'

import {
  ArrowRight,
  CheckCircle2,
  Circle,
  ListChecks,
  Trophy,
} from 'lucide-react'

import {
  motion,
  useReducedMotion,
} from 'motion/react'

import DashboardSectionCard from './DashboardSectionCard'


export default function ProfileCompletion({
  profileCompletion,
}) {

  const shouldReduceMotion = useReducedMotion()

  const rawPercentage = Number(
    profileCompletion?.percentage ?? 0
  )

  const percentage = Number.isFinite(rawPercentage)
    ? Math.min(100, Math.max(0, rawPercentage))
    : 0

  const items = Array.isArray(
    profileCompletion?.items
  )
    ? profileCompletion.items
    : []

  const completedCount =
    profileCompletion?.completed_count ?? 0

  const totalItems =
    profileCompletion?.total_items ?? items.length

  const isComplete =
    profileCompletion?.is_complete === true


  return (

    <DashboardSectionCard

      title="Profile Completion"

      description="Build a stronger professional profile."

      icon={ListChecks}

      className="h-full"

    >

      {/* Completion Summary */}

      <div className="
        flex flex-wrap items-center
        justify-between gap-3
      ">

        <div>

          <p className={`
            text-3xl font-bold tabular-nums
            ${
              isComplete
                ? 'text-emerald-600'
                : 'text-violet-600'
            }
          `}>

            {percentage}%

          </p>

          <p className="
            mt-1 text-xs text-slate-500
          ">

            {completedCount} of {totalItems}
            {' '}requirements completed

          </p>

        </div>

        {isComplete && (

          <div className="
            flex h-12 w-12 items-center
            justify-center rounded-xl
            bg-emerald-50 text-emerald-600
          ">

            <Trophy
              size={24}
              aria-hidden="true"
            />

          </div>

        )}

      </div>


      {/* Completion Progress Bar */}

      <div

        role="progressbar"

        aria-label="Profile completion"

        aria-valuemin={0}

        aria-valuemax={100}

        aria-valuenow={percentage}

        className="
          mt-4 h-2.5 overflow-hidden
          rounded-full bg-slate-100
        "

      >

        <motion.div

          initial={
            shouldReduceMotion
              ? false
              : { width: 0 }
          }

          animate={{
            width: `${percentage}%`,
          }}

          transition={{
            duration: shouldReduceMotion
              ? 0
              : 0.7,
          }}

          className={`
            h-full rounded-full
            ${
              isComplete
                ? 'bg-emerald-500'
                : 'bg-violet-600'
            }
          `}

        />

      </div>


      {/* Profile Requirements */}

      <ul className="mt-6 space-y-2">

        {items.map((item) => (

          <li key={item.id}>

            <Link

              to={item.path || '/candidate/profile'}

              className="
                group flex items-center
                justify-between gap-3
                rounded-xl border
                border-slate-100
                px-3 py-2.5
                transition-colors
                hover:border-violet-100
                hover:bg-violet-50/40
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-violet-500
              "

            >

              <div className="
                flex min-w-0
                items-center gap-3
              ">

                {item.completed ? (

                  <CheckCircle2
                    size={18}
                    aria-hidden="true"
                    className="
                      shrink-0 text-emerald-500
                    "
                  />

                ) : (

                  <Circle
                    size={18}
                    aria-hidden="true"
                    className="
                      shrink-0 text-slate-300
                    "
                  />

                )}

                <span className="
                  text-sm font-medium
                  text-slate-700
                ">

                  {item.label}

                </span>

              </div>

              <span className={`
                shrink-0 text-xs
                ${
                  item.completed
                    ? 'text-emerald-600'
                    : 'text-slate-500'
                }
              `}>

                {item.completed
                  ? 'Completed'
                  : 'Pending'
                }

              </span>

            </Link>

          </li>

        ))}

      </ul>


      {/* Completion Message */}

      <div className={`
        mt-5 rounded-xl p-4
        ${
          isComplete
            ? 'bg-emerald-50'
            : 'bg-violet-50'
        }
      `}>

        <p className={`
          text-sm font-semibold
          ${
            isComplete
              ? 'text-emerald-800'
              : 'text-violet-800'
          }
        `}>

          {isComplete
            ? 'Great work! Your profile is complete.'
            : 'Make your profile more complete.'
          }

        </p>

        <p className={`
          mt-1 text-xs leading-relaxed
          ${
            isComplete
              ? 'text-emerald-700'
              : 'text-violet-700'
          }
        `}>

          {isComplete
            ? 'Keep your professional information updated.'
            : 'Complete the remaining requirements to strengthen your professional profile.'
          }

        </p>

      </div>


      {/* Profile Navigation */}

      <Link

        to="/candidate/profile"

        className="
          mt-5 inline-flex min-h-10
          items-center gap-2
          rounded-lg text-sm font-semibold
          text-violet-600
          hover:text-violet-800
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-violet-500
        "

      >

        {isComplete
          ? 'View Profile'
          : 'Complete Profile'
        }

        <ArrowRight
          size={16}
          aria-hidden="true"
        />

      </Link>

    </DashboardSectionCard>

  )

}
