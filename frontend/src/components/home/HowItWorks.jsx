
import { Link } from 'react-router-dom'

import {
  motion,
  useReducedMotion,
} from 'motion/react'

import {
  Route,
  Rocket,
  ArrowRight,
  LayoutDashboard,
  Building2,
  BriefcaseBusiness,
  LoaderCircle,
} from 'lucide-react'

import useAuth from '@/hooks/useAuth'

import AnimatedSection from '@/components/ui/AnimatedSection'

import JourneyStepCard from './journey/JourneyStepCard'

import { journeySteps } from './journey/journeySteps'


// Animated Career Journey Timeline
function JourneyTimeline() {
  const reduceMotion = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      className="relative mb-8 hidden lg:block"
    >

      {/* Background Connecting Line */}
      <div
        className="
          absolute left-[12.5%] right-[12.5%]
          top-1/2 h-0.5 -translate-y-1/2
          rounded-full bg-slate-200
        "
      />


      {/* Animated Gradient Connecting Line */}
      <motion.div

        initial={
          reduceMotion
            ? false
            : { scaleX: 0 }
        }

        whileInView={{
          scaleX: 1,
        }}

        viewport={{
          once: true,
          amount: 0.8,
        }}

        transition={{
          duration: reduceMotion ? 0 : 1.1,
          ease: 'easeOut',
        }}

        className="
          absolute left-[12.5%] right-[12.5%]
          top-1/2 h-0.5 -translate-y-1/2
          origin-left rounded-full
          bg-linear-to-r
          from-violet-500
          via-blue-500
          via-60%
          to-emerald-500
        "
      />


      {/* Step Indicators */}
      <div className="relative grid grid-cols-4">

        {journeySteps.map((step, index) => (

          <div
            key={step.id}
            className="flex justify-center"
          >

            <motion.div

              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, scale: 0.6 }
              }

              whileInView={{
                opacity: 1,
                scale: 1,
              }}

              viewport={{
                once: true,
              }}

              transition={{
                duration: reduceMotion ? 0 : 0.4,

                delay: reduceMotion
                  ? 0
                  : index * 0.18,

                ease: 'easeOut',
              }}

              style={{
                borderColor: step.accentColor,
              }}

              className="
                flex h-12 w-12
                items-center justify-center
                rounded-full border-2
                bg-white p-1
                shadow-sm
              "
            >

              <span

                style={{
                  backgroundColor: step.accentColor,
                }}

                className="
                  flex h-full w-full
                  items-center justify-center
                  rounded-full text-sm
                  font-bold text-white
                "
              >

                {step.step}

              </span>

            </motion.div>

          </div>

        ))}

      </div>

    </div>
  )
}


// Main How It Works Section
function HowItWorks() {
  const {
    user,
    loading,
    isAuthenticated,
  } = useAuth()


  const isCandidate =
    isAuthenticated && user?.role === 'CANDIDATE'


  const isRecruiter =
    isAuthenticated && user?.role === 'RECRUITER'


  const isUnknownRole =
    isAuthenticated &&
    !isCandidate &&
    !isRecruiter


  // Default Guest CTA
  let cta = {
    title: 'Your next chapter starts here.',

    description:
      'Create your HireSmart account, build your professional profile, and discover your next career opportunity.',

    primaryLabel: 'Start Your Career Journey',

    primaryPath: '/register',

    secondaryLabel: 'Explore Jobs',

    secondaryPath: '/jobs',

    icon: Rocket,
  }


  // Candidate CTA
  if (isCandidate) {

    cta = {
      title: 'Continue your career journey.',

      description:
        'Manage your professional profile, explore resume insights, and discover relevant job opportunities.',

      primaryLabel: 'Go to My Dashboard',

      primaryPath: '/candidate/dashboard',

      secondaryLabel: 'Explore Jobs',

      secondaryPath: '/jobs',

      icon: LayoutDashboard,
    }

  } else if (isRecruiter) {

    // Recruiter CTA
    cta = {
      title: 'Build your next great team.',

      description:
        'Manage your hiring workspace, publish job opportunities, and connect with potential candidates.',

      primaryLabel: 'Go to Recruiter Dashboard',

      primaryPath: '/recruiter/dashboard',

      secondaryLabel: 'Post a Job',

      secondaryPath: '/recruiter/post-job',

      icon: Building2,
    }

  } else if (isUnknownRole) {

    // Safe fallback for other authenticated roles
    cta = {
      title: 'Discover more with HireSmart.',

      description:
        'Explore available opportunities and learn more about our professional career platform.',

      primaryLabel: 'Explore Jobs',

      primaryPath: '/jobs',

      secondaryLabel: 'Contact Us',

      secondaryPath: '/contact',

      icon: BriefcaseBusiness,
    }

  }


  const CTAIcon = cta.icon


  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"

      className="
        relative isolate overflow-hidden
        bg-white py-16
        sm:py-20 lg:py-24
      "
    >

      {/* Decorative Background Glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -left-48 top-20
          h-120 w-120 rounded-full
          bg-violet-100/50 blur-3xl
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-48 -right-32
          h-120 w-120 rounded-full
          bg-blue-100/40 blur-3xl
        "
      />


      <div className="
        relative mx-auto max-w-350
        px-4 sm:px-6 lg:px-8
      ">

        {/* Section Header */}
        <AnimatedSection>

          <div className="mx-auto max-w-3xl text-center">

            <span className="
              inline-flex items-center gap-2
              rounded-full border border-violet-200
              bg-violet-50 px-4 py-2
              text-xs font-semibold
              text-violet-700
            ">

              <Route
                size={16}
                aria-hidden="true"
              />

              HOW IT WORKS

            </span>


            <h2

              id="how-it-works-heading"

              className="
                mt-6 text-3xl font-bold
                leading-tight tracking-tight
                text-slate-900
                sm:text-4xl lg:text-5xl
              "
            >

              Your career journey,

              <span className="
                mt-1 block bg-linear-to-r
                from-violet-600 via-purple-600
                to-indigo-600
                bg-clip-text text-transparent
              ">

                made simpler.

              </span>

            </h2>


            <p className="
              mx-auto mt-5 max-w-2xl
              text-sm leading-relaxed
              text-slate-500 sm:text-base
            ">

              From building your professional profile
              to discovering your next opportunity,
              HireSmart helps you navigate your career
              journey in four simple steps.

            </p>

          </div>

        </AnimatedSection>


        {/* Career Journey Steps */}
        <div className="mt-12 lg:mt-16">

          {/* Desktop Animated Timeline */}
          <JourneyTimeline />


          {/* Responsive Journey Cards */}
          <ol className="
            grid list-none gap-5
            sm:grid-cols-2
            lg:grid-cols-4 lg:gap-6
          ">

            {journeySteps.map((step, index) => (

              <li
                key={step.id}
                className="h-full min-w-0"
              >

                <JourneyStepCard
                  step={step}
                  index={index}
                  isCandidate={isCandidate}
                  isRecruiter={
                    isRecruiter || isUnknownRole
                  }
                  loading={loading}
                />

              </li>

            ))}

          </ol>

        </div>


        {/* Supporting Message */}
        <AnimatedSection delay={0.1}>

          <p className="
            mx-auto mt-8 max-w-2xl
            text-center text-sm
            leading-relaxed text-slate-500
          ">

            Follow these steps at your own pace.
            You can explore job opportunities
            at any stage of your career journey.

          </p>

        </AnimatedSection>


        {/* Premium Role-Based CTA */}
        <AnimatedSection delay={0.15}>

          <div className="
            relative isolate mt-10
            overflow-hidden rounded-3xl
            border border-violet-100
            bg-linear-to-br
            from-violet-50 via-white
            to-indigo-50
            px-5 py-10
            sm:px-8 sm:py-12
            lg:mt-14
          ">

            {/* CTA Decorative Elements */}
            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -left-24 -top-24
                h-72 w-72 rounded-full
                bg-violet-200/40 blur-3xl
              "
            />

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -bottom-24 -right-24
                h-72 w-72 rounded-full
                bg-indigo-200/40 blur-3xl
              "
            />


            <div className="
              relative mx-auto max-w-3xl
              text-center
            ">

              {loading ? (

                <div
                  role="status"
                  className="
                    flex min-h-45 flex-col
                    items-center justify-center
                    gap-4
                  "
                >

                  <LoaderCircle
                    size={30}
                    className="
                      text-violet-600
                      motion-safe:animate-spin
                    "
                    aria-hidden="true"
                  />

                  <p className="
                    text-sm font-medium
                    text-slate-600
                  ">

                    Preparing your workspace...

                  </p>

                </div>

              ) : (

                <>

                  {/* CTA Icon */}
                  <div className="
                    mx-auto flex h-16 w-16
                    items-center justify-center
                    rounded-2xl border
                    border-violet-100 bg-white
                    text-violet-600 shadow-sm
                  ">

                    <CTAIcon
                      size={30}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />

                  </div>


                  {/* CTA Title */}
                  <h3 className="
                    mt-6 text-2xl font-bold
                    tracking-tight text-slate-900
                    sm:text-3xl
                  ">

                    {cta.title}

                  </h3>


                  {/* CTA Description */}
                  <p className="
                    mx-auto mt-4 max-w-xl
                    text-sm leading-relaxed
                    text-slate-500 sm:text-base
                  ">

                    {cta.description}

                  </p>


                  {/* CTA Buttons */}
                  <div className="
                    mt-7 flex flex-col
                    items-stretch justify-center
                    gap-3 sm:flex-row
                    sm:flex-wrap sm:items-center
                  ">

                    <Link

                      to={cta.primaryPath}

                      className="
                        group inline-flex
                        items-center justify-center
                        gap-2 rounded-xl
                        bg-linear-to-r
                        from-violet-600
                        to-indigo-600
                        px-6 py-3.5
                        text-center text-sm
                        font-semibold text-white
                        shadow-lg shadow-violet-200/70
                        transition-shadow
                        hover:shadow-violet-300/80

                        focus-visible:outline-2
                        focus-visible:outline-offset-2
                        focus-visible:outline-violet-600
                      "
                    >

                      {cta.primaryLabel}

                      <ArrowRight

                        size={18}

                        aria-hidden="true"

                        className="
                          shrink-0 transition-transform
                          motion-safe:group-hover:translate-x-1
                        "
                      />

                    </Link>


                    <Link

                      to={cta.secondaryPath}

                      className="
                        inline-flex items-center
                        justify-center rounded-xl
                        border border-violet-200
                        bg-white px-6 py-3.5
                        text-center text-sm
                        font-semibold text-violet-700
                        transition-colors
                        hover:bg-violet-50

                        focus-visible:outline-2
                        focus-visible:outline-offset-2
                        focus-visible:outline-violet-600
                      "
                    >

                      {cta.secondaryLabel}

                    </Link>

                  </div>

                </>

              )}

            </div>

          </div>

        </AnimatedSection>

      </div>

    </section>
  )
}


export default HowItWorks
