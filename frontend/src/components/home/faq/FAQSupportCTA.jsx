
import { Link } from 'react-router-dom'

import {
  motion,
  useReducedMotion,
} from 'motion/react'

import {
  Headset,
  MessageCircle,
  ArrowRight,
  UserRoundPlus,
  LayoutDashboard,
  Building2,
  BriefcaseBusiness,
  CircleHelp,
  LoaderCircle,
} from 'lucide-react'

import useAuth from '@/hooks/useAuth'

import AnimatedSection from '@/components/ui/AnimatedSection'


// Role-based FAQ Support Panel

function FAQSupportCTA() {

  const reduceMotion = useReducedMotion()

  const {
    user,
    loading,
    isAuthenticated,
  } = useAuth()


  // Identify Current User Role

  const isCandidate =
    isAuthenticated &&
    user?.role === 'CANDIDATE'

  const isRecruiter =
    isAuthenticated &&
    user?.role === 'RECRUITER'


  // Default Guest Configuration

  let supportConfig = {

    description:
      'Learn more about HireSmart and take the first step toward your next career or recruitment opportunity.',

    secondaryLabel: 'Create Account',

    secondaryRoute: '/register',

    secondaryIcon: UserRoundPlus,

  }


  // Candidate Configuration

  if (isCandidate) {

    supportConfig = {

      description:
        'Find additional guidance for your job search, professional profile, and resume intelligence journey.',

      secondaryLabel: 'My Dashboard',

      secondaryRoute: '/candidate/dashboard',

      secondaryIcon: LayoutDashboard,

    }

  }


  // Recruiter Configuration

  else if (isRecruiter) {

    supportConfig = {

      description:
        'Find additional guidance for managing your recruitment workspace, job listings, and candidate applications.',

      secondaryLabel: 'Recruiter Dashboard',

      secondaryRoute: '/recruiter/dashboard',

      secondaryIcon: Building2,

    }

  }


  // Fallback for Other Authenticated Roles

  else if (isAuthenticated) {

    supportConfig = {

      description:
        'Explore HireSmart and find additional guidance for using the platform.',

      secondaryLabel: 'Explore Jobs',

      secondaryRoute: '/jobs',

      secondaryIcon: BriefcaseBusiness,

    }

  }


  const SecondaryIcon =
    supportConfig.secondaryIcon


  return (

    <AnimatedSection

      delay={0.12}

      className="mt-10 sm:mt-12"

    >

      <div className="
        relative isolate overflow-hidden
        rounded-3xl border border-violet-200
        bg-linear-to-br
        from-violet-50 via-white to-indigo-50
        px-5 py-8
        shadow-sm
        sm:px-8 sm:py-10
        lg:px-12 lg:py-12
      ">

        {/* Decorative Background Glows */}

        <div

          aria-hidden="true"

          className="
            pointer-events-none absolute
            -left-24 -top-24 -z-10
            h-72 w-72 rounded-full
            bg-violet-200/40 blur-3xl
          "

        />


        <div

          aria-hidden="true"

          className="
            pointer-events-none absolute
            -bottom-24 -right-24 -z-10
            h-72 w-72 rounded-full
            bg-indigo-200/40 blur-3xl
          "

        />


        {/* Decorative Circles */}

        <div

          aria-hidden="true"

          className="
            pointer-events-none absolute
            -right-16 -top-16 -z-10
            hidden h-64 w-64 rounded-full
            border border-violet-200/50
            sm:block
          "

        />


        <div

          aria-hidden="true"

          className="
            pointer-events-none absolute
            -right-8 -top-8 -z-10
            hidden h-48 w-48 rounded-full
            border border-violet-200/50
            sm:block
          "

        />


        {/* Main Support Content */}

        <div className="
          relative mx-auto flex max-w-2xl
          flex-col items-center text-center
        ">

          {/* Animated Support Icon */}

          <motion.div

            initial={
              reduceMotion
                ? false
                : { opacity: 0, scale: 0.85 }
            }

            whileInView={{
              opacity: 1,
              scale: 1,
            }}

            viewport={{
              once: true,
              amount: 0.3,
            }}

            whileHover={
              reduceMotion
                ? undefined
                : {
                    scale: 1.06,
                    rotate: -5,
                  }
            }

            transition={{
              duration: reduceMotion ? 0 : 0.4,

              ease: 'easeOut',
            }}

            className="
              flex h-16 w-16
              items-center justify-center
              rounded-2xl border
              border-violet-200
              bg-white text-violet-600
              shadow-lg shadow-violet-100
              sm:h-20 sm:w-20
            "

          >

            <Headset

              size={34}

              strokeWidth={1.7}

              aria-hidden="true"

            />

          </motion.div>


          {/* Supporting Label */}

          <span className="
            mt-6 text-xs font-bold
            tracking-wider text-violet-700
          ">

            WE'RE HERE TO HELP

          </span>


          {/* Support Heading */}

          <h3 className="
            mt-3 text-2xl font-bold
            tracking-tight text-slate-900
            sm:text-3xl lg:text-4xl
          ">

            Still have questions?

          </h3>


          {/* Authentication Loading State */}

          {loading ? (

            <div

              role="status"

              className="
                flex min-h-40
                flex-col items-center
                justify-center gap-3
                text-sm text-slate-500
              "

            >

              <LoaderCircle

                size={25}

                aria-hidden="true"

                className="
                  text-violet-600
                  motion-safe:animate-spin
                "

              />

              Preparing your support options...

            </div>

          ) : (

            <>

              {/* Role-based Description */}

              <p className="
                mt-4 max-w-xl
                text-sm leading-7
                text-slate-600
                sm:text-base
              ">

                {supportConfig.description}

              </p>


              {/* Role-based Support Actions */}

              <div className="
                mt-7 flex w-full
                flex-col items-stretch
                justify-center gap-3
                sm:w-auto sm:flex-row
                sm:flex-wrap
              ">

                {/* Primary Contact Button */}

                <Link

                  to="/contact"

                  className="
                    group inline-flex
                    items-center justify-center
                    gap-2.5 rounded-xl
                    bg-linear-to-r
                    from-violet-600 to-indigo-600
                    px-6 py-3.5
                    text-sm font-semibold
                    text-white
                    shadow-lg shadow-violet-200/70

                    transition-all duration-200
                    hover:shadow-xl
                    hover:shadow-violet-200

                    motion-safe:hover:-translate-y-0.5
                    motion-reduce:transition-none

                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-violet-600
                  "

                >

                  <MessageCircle

                    size={18}

                    aria-hidden="true"

                  />

                  Contact Us

                  <ArrowRight

                    size={17}

                    aria-hidden="true"

                    className="
                      motion-safe:transition-transform
                      motion-safe:group-hover:translate-x-1
                    "

                  />

                </Link>


                {/* Secondary Role-based Button */}

                <Link

                  to={supportConfig.secondaryRoute}

                  className="
                    inline-flex items-center
                    justify-center gap-2.5
                    rounded-xl border
                    border-violet-200
                    bg-white px-6 py-3.5
                    text-sm font-semibold
                    text-violet-700
                    shadow-sm

                    transition-all duration-200
                    hover:border-violet-300
                    hover:bg-violet-50
                    hover:shadow-md

                    motion-safe:hover:-translate-y-0.5
                    motion-reduce:transition-none

                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-violet-600
                  "

                >

                  <SecondaryIcon

                    size={18}

                    aria-hidden="true"

                  />

                  {supportConfig.secondaryLabel}

                </Link>

              </div>

            </>

          )}


          {/* Supporting Message */}

          <div className="
            mt-6 flex items-center
            justify-center gap-2
            border-t border-violet-100
            pt-5 text-xs text-slate-500
            sm:text-sm
          ">

            <CircleHelp

              size={16}

              aria-hidden="true"

              className="shrink-0 text-violet-500"

            />

            <span>

              Explore guidance for your
              HireSmart journey.

            </span>

          </div>

        </div>

      </div>

    </AnimatedSection>

  )

}


export default FAQSupportCTA
