
import { Link } from 'react-router-dom'

import {
  ArrowRight,
  BriefcaseBusiness,
  Sparkles,
  UserRound,
} from 'lucide-react'

import {
  motion,
  useReducedMotion,
} from 'motion/react'


export default function DashboardWelcome({
  candidate,
  profileCompletion,
}) {

  const reduceMotion = useReducedMotion()

  const firstName =
    candidate?.first_name?.trim() ||
    candidate?.username ||
    'Candidate'

  const isProfileComplete =
    profileCompletion?.is_complete === true

  return (

    <motion.section

      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 16 }
      }

      animate={{
        opacity: 1,
        y: 0,
      }}

      transition={{
        duration: reduceMotion ? 0 : 0.5,
      }}

      className="
        relative isolate overflow-hidden
        rounded-2xl
        bg-gradient-to-br
        from-violet-700
        via-purple-700
        to-indigo-800
        p-6 text-white
        shadow-lg shadow-violet-200/50
        sm:p-8
        lg:p-10
      "
    >

      {/* Decorative background */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -right-20 -top-24
          h-80 w-80 rounded-full
          bg-white/10 blur-3xl
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -bottom-32 right-24
          h-72 w-72 rounded-full
          bg-fuchsia-400/20 blur-3xl
        "
      />

      <div className="
        relative z-10 flex
        items-center justify-between gap-8
      ">

        <div className="min-w-0 max-w-2xl">

          {/* Welcome label */}

          <div className="
            mb-5 inline-flex items-center gap-2
            rounded-full border border-white/20
            bg-white/10 px-3 py-1.5
            text-xs font-medium text-violet-100
          ">

            <Sparkles
              size={14}
              aria-hidden="true"
            />

            Your Career Journey

          </div>

          {/* Personalized heading */}

          <h2 className="
            break-words text-2xl
            font-bold leading-tight
            sm:text-3xl lg:text-4xl
          ">

            Welcome back, {firstName}! 👋

          </h2>

          {/* Dynamic description */}

          <p className="
            mt-3 max-w-xl text-sm
            leading-relaxed text-violet-100
            sm:text-base
          ">

            {isProfileComplete
              ? 'Your profile is complete. Explore new opportunities and take the next step in your career.'
              : 'Build your professional profile, discover relevant opportunities, and move closer to your career goals.'
            }

          </p>

          {/* Action buttons */}

          <div className="
            mt-7 flex flex-wrap
            items-center gap-3
          ">

            <Link
              to="/candidate/profile"
              className="
                inline-flex min-h-11 items-center
                justify-center gap-2 rounded-xl
                bg-white px-5 py-3
                text-sm font-semibold
                text-violet-700
                transition-colors
                hover:bg-violet-50
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-white
                focus-visible:ring-offset-2
                focus-visible:ring-offset-violet-700
              "
            >

              <UserRound
                size={17}
                aria-hidden="true"
              />

              {isProfileComplete
                ? 'View Profile'
                : 'Complete Profile'
              }

            </Link>

            <Link
              to="/jobs"
              className="
                inline-flex min-h-11 items-center
                justify-center gap-2 rounded-xl
                border border-white/40
                bg-white/10 px-5 py-3
                text-sm font-semibold
                text-white transition-colors
                hover:bg-white/20
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-white
              "
            >

              Explore Jobs

              <ArrowRight
                size={17}
                aria-hidden="true"
              />

            </Link>

          </div>

        </div>

        {/* Desktop decorative illustration */}

        <div
          aria-hidden="true"
          className="
            relative hidden shrink-0
            lg:block
          "
        >

          <div className="
            flex h-40 w-40 items-center
            justify-center rounded-full
            border border-white/20
            bg-white/10
            xl:h-48 xl:w-48
          ">

            <div className="
              flex h-28 w-28 items-center
              justify-center rounded-3xl
              border border-white/20
              bg-white/15
              shadow-2xl
            ">

              <BriefcaseBusiness
                size={64}
                strokeWidth={1.4}
                className="text-white"
              />

            </div>

          </div>

          <Sparkles
            size={32}
            className="
              absolute right-0 top-1
              text-amber-200
            "
          />

          <Sparkles
            size={20}
            className="
              absolute bottom-3 left-0
              text-violet-200
            "
          />

        </div>

      </div>

    </motion.section>

  )
}
