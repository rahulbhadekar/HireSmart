
import { Link } from 'react-router-dom'

import {
  motion,
  useReducedMotion,
} from 'motion/react'

import {
  ArrowUpRight,
} from 'lucide-react'


function JourneyStepCard({
  step,
  index = 0,
  isCandidate = false,
  isRecruiter = false,
  loading = false,
}) {
  const reduceMotion = useReducedMotion()

  const StepIcon = step.icon


  // Navigation Configuration
  const destination = isCandidate
    ? step.candidateRoute
    : step.guestRoute


  const actionLabel = isCandidate
    ? step.actionLabel
    : step.id === 'create-profile'
      ? 'Create an Account'
      : step.id === 'upload-resume'
        ? 'Get Started'
        : step.actionLabel


  // Recruiters see informational cards.
  const showAction = !isRecruiter && !loading

  const isSectionLink =
    destination === '/#resume-intelligence'


  return (
    <motion.article

      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 24 }
      }

      whileInView={{
        opacity: 1,
        y: 0,
      }}

      viewport={{
        once: true,
        amount: 0.15,
      }}

      transition={{
        duration: reduceMotion ? 0 : 0.55,
        delay: reduceMotion
          ? 0
          : Math.min(index * 0.1, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}

      className="
        relative h-full min-w-0
      "
    >

      <motion.div

        whileHover={
          reduceMotion
            ? undefined
            : { y: -7 }
        }

        transition={{
          duration: reduceMotion ? 0 : 0.25,
          ease: 'easeOut',
        }}

        className={`
          group relative isolate
          flex h-full flex-col
          overflow-hidden rounded-3xl
          border border-slate-200
          bg-white p-5 sm:p-6
          transition-shadow duration-300

          hover:shadow-[0_20px_45px_-18px_rgba(15,23,42,0.18)]

          ${step.borderClassName}
        `}
      >

        {/* Decorative Background Glow */}
        <div
          aria-hidden="true"

          className={`
            pointer-events-none absolute
            -right-12 -top-12
            -z-10 h-40 w-40
            rounded-full blur-3xl
            opacity-50 transition-opacity
            duration-300
            group-hover:opacity-100

            ${step.glowClassName}
          `}
        />


        {/* Animated Top Accent */}
        <div
          aria-hidden="true"

          style={{
            backgroundColor: step.accentColor,
          }}

          className="
            absolute left-0 right-0 top-0
            h-1 origin-left scale-x-0
            transition-transform duration-300
            group-hover:scale-x-100
            group-focus-within:scale-x-100
            motion-reduce:transition-none
          "
        />


        {/* Icon and Step Number */}
        <div className="flex items-center justify-between gap-3">

          <div
            className={`
              flex h-14 w-14 shrink-0
              items-center justify-center
              rounded-2xl sm:h-16 sm:w-16
              transition-transform duration-300

              motion-safe:group-hover:scale-110
              motion-safe:group-hover:-rotate-3

              ${step.iconClassName}
            `}
          >

            <StepIcon
              size={29}
              strokeWidth={1.8}
              aria-hidden="true"
            />

          </div>


          <span

            aria-hidden="true"

            className={`
              select-none text-5xl
              font-extrabold tracking-tight
              transition-transform duration-300
              sm:text-6xl

              motion-safe:group-hover:scale-110

              ${step.numberClassName}
            `}
          >

            {step.step}

          </span>

        </div>


        {/* Step Label */}
        <div className="mt-6">

          <span

            style={{
              color: step.accentColor,
            }}

            className="
              text-xs font-bold
              tracking-[0.15em]
            "
          >

            STEP {step.step}

          </span>

        </div>


        {/* Step Title */}
        <h3 className="
          mt-3 text-lg font-bold
          leading-snug text-slate-900
          sm:text-xl
        ">

          {step.title}

        </h3>


        {/* Step Description */}
        <p className="
          mt-3 text-sm leading-relaxed
          text-slate-500
        ">

          {step.description}

        </p>


        {/* Equal Card Height Spacer */}
        <div className="flex-1" />


        {/* Card Action */}
        {showAction && (

          <div className="
            mt-6 border-t
            border-slate-100 pt-4
          ">

            {isSectionLink ? (

              <a
                href="#resume-intelligence"

                style={{
                  color: step.accentColor,
                }}

                className="
                  group/action flex
                  items-center justify-between
                  gap-2 rounded-md py-1
                  text-sm font-semibold

                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-violet-600
                "
              >

                <span>{actionLabel}</span>

                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="
                    shrink-0
                    transition-transform
                    duration-200

                    motion-safe:group-hover/action:translate-x-0.5
                    motion-safe:group-hover/action:-translate-y-0.5
                  "
                />

              </a>

            ) : (

              <Link
                to={destination}

                style={{
                  color: step.accentColor,
                }}

                className="
                  group/action flex
                  items-center justify-between
                  gap-2 rounded-md py-1
                  text-sm font-semibold

                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-violet-600
                "
              >

                <span>{actionLabel}</span>

                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="
                    shrink-0
                    transition-transform
                    duration-200

                    motion-safe:group-hover/action:translate-x-0.5
                    motion-safe:group-hover/action:-translate-y-0.5
                  "
                />

              </Link>

            )}

          </div>

        )}

      </motion.div>

    </motion.article>
  )
}


export default JourneyStepCard
