
import { Link } from 'react-router-dom'

import { ArrowUpRight } from 'lucide-react'

import {
  motion,
  useReducedMotion,
} from 'motion/react'


// ==========================================
// Statistics Card Color Configuration
// ==========================================

const colorStyles = {

  blue: {
    icon: 'bg-blue-50 text-blue-600',
  },

  violet: {
    icon: 'bg-violet-50 text-violet-600',
  },

  emerald: {
    icon: 'bg-emerald-50 text-emerald-600',
  },

  amber: {
    icon: 'bg-amber-50 text-amber-600',
  },

}


// ==========================================
// Dashboard Statistics Card
// ==========================================

export default function DashboardStatCard({

  title,

  value,

  description,

  icon: Icon,

  color = 'violet',

  path,

  progress,

  index = 0,

}) {

  const shouldReduceMotion = useReducedMotion()

  const styles =
    colorStyles[color] || colorStyles.violet


  const hasProgress =
    typeof progress === 'number' &&
    Number.isFinite(progress)


  const progressValue = hasProgress

    ? Math.min(100, Math.max(0, progress))

    : 0


  // ========================================
  // Statistics Card Layout
  // ========================================

  return (

    <motion.div

      className="h-full min-w-0"

      initial={
        shouldReduceMotion
          ? false
          : {
              opacity: 0,
              y: 16,
            }
      }

      animate={{
        opacity: 1,
        y: 0,
      }}

      transition={{
        duration: shouldReduceMotion
          ? 0
          : 0.4,

        delay: shouldReduceMotion
          ? 0
          : index * 0.08,
      }}

    >

      <Link

        to={path}

        className="
          group block h-full
          rounded-2xl
          border border-slate-200
          bg-white p-5
          shadow-sm
          transition-all
          hover:border-violet-200
          hover:shadow-md
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-violet-500
          focus-visible:ring-offset-2
        "

      >

        {/* Card Header */}

        <div className="
          flex items-center
          justify-between gap-3
        ">

          {/* Statistics Icon */}

          <div

            className={`
              flex h-12 w-12
              shrink-0 items-center
              justify-center rounded-xl
              ${styles.icon}
            `}

          >

            {Icon && (

              <Icon

                size={24}

                strokeWidth={2}

                aria-hidden="true"

              />

            )}

          </div>


          {/* Navigation Indicator */}

          <ArrowUpRight

            size={18}

            aria-hidden="true"

            className="
              text-slate-400
              transition-colors
              group-hover:text-violet-600
            "

          />

        </div>


        {/* Statistics Value */}

        <div className="mt-5">

          <p className="
            text-3xl font-bold
            tracking-tight text-slate-900
            tabular-nums
          ">

            {value}

          </p>


          {/* Statistics Title */}

          <h3 className="
            mt-1 text-sm font-semibold
            text-slate-700
          ">

            {title}

          </h3>


          {/* Statistics Description */}

          <p className="
            mt-2 text-xs leading-relaxed
            text-slate-500
          ">

            {description}

          </p>

        </div>


        {/* Optional Progress Bar */}

        {hasProgress && (

          <div

            role="progressbar"

            aria-label={`${title} progress`}

            aria-valuemin={0}

            aria-valuemax={100}

            aria-valuenow={progressValue}

            className="
              mt-4 h-2 w-full
              overflow-hidden
              rounded-full bg-slate-100
            "

          >

            <motion.div

              initial={
                shouldReduceMotion
                  ? false
                  : {
                      width: 0,
                    }
              }

              animate={{
                width: `${progressValue}%`,
              }}

              transition={{
                duration: shouldReduceMotion
                  ? 0
                  : 0.7,
              }}

              className={`
                h-full rounded-full
                ${
                  progressValue === 100
                    ? 'bg-emerald-500'
                    : 'bg-violet-600'
                }
              `}

            />

          </div>

        )}

      </Link>

    </motion.div>

  )

}
