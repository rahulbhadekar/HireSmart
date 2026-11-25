
import { useState } from 'react'

import { Link } from 'react-router-dom'

import {
  Building2,
  ArrowRight,
  BriefcaseBusiness,
  LoaderCircle,
  ShieldCheck,
  ClipboardList,
  UsersRound,
} from 'lucide-react'

import useAuth from '@/hooks/useAuth'

import AnimatedSection from '@/components/ui/AnimatedSection'

import RecruitmentFeatureCard from './recruitment/RecruitmentFeatureCard'

import RecruitmentPreview from './recruitment/RecruitmentPreview'

import {
  recruitmentFeatures,
  DEFAULT_RECRUITMENT_FEATURE,
} from './recruitment/recruitmentFeatures'


// Recruitment Section Highlights
const recruitmentHighlights = [

  {
    id: 'structured-hiring',

    title: 'Structured Hiring',

    description:
      'Organize job requirements and recruitment activities in one workspace.',

    icon: ClipboardList,

    iconClassName:
      'bg-violet-100 text-violet-600',
  },

  {
    id: 'candidate-focused',

    title: 'Candidate-Focused Review',

    description:
      'Review relevant candidate information to support informed hiring decisions.',

    icon: UsersRound,

    iconClassName:
      'bg-blue-100 text-blue-600',
  },

  {
    id: 'responsible-recruitment',

    title: 'Responsible Recruitment',

    description:
      'Keep hiring decisions in the hands of recruiters and protect private records in public demos.',

    icon: ShieldCheck,

    iconClassName:
      'bg-emerald-100 text-emerald-600',
  },

]


// Main Premium Recruiter Section
function RecruiterSection() {
  const {
    user,
    loading,
    isAuthenticated,
  } = useAuth()


  // Central Feature Selection State
  const [activeFeature, setActiveFeature] =
    useState(DEFAULT_RECRUITMENT_FEATURE)


  // Find Selected Recruitment Feature
  const selectedFeature =
    recruitmentFeatures.find(
      (feature) => feature.id === activeFeature
    ) ?? recruitmentFeatures[0]


  // Authentication Roles
  const isRecruiter =
    isAuthenticated &&
    user?.role === 'RECRUITER'


  const isCandidate =
    isAuthenticated &&
    user?.role === 'CANDIDATE'


  // Default Guest CTA
  let cta = {

    title:
      'Find the right talent for your team.',

    description:
      'Create a HireSmart account, select the recruiter role, and begin your professional hiring journey.',

    primaryLabel: 'Start Hiring',

    primaryPath: '/register',

    secondaryLabel: 'Recruiter Login',

    secondaryPath: '/login',

    icon: Building2,

  }


  // Recruiter CTA
  if (isRecruiter) {

    cta = {

      title:
        'Your recruitment workspace awaits.',

      description:
        `Continue to ${selectedFeature.title.toLowerCase()} and manage your recruitment activities.`,

      primaryLabel:
        selectedFeature.actionLabel,

      primaryPath:
        selectedFeature.recruiterRoute,

      secondaryLabel:
        'Recruiter Dashboard',

      secondaryPath:
        '/recruiter/dashboard',

      icon:
        selectedFeature.icon,

    }

  } else if (isCandidate) {

    // Candidate CTA
    cta = {

      title:
        'Discover your next opportunity.',

      description:
        'Explore opportunities published by employers and continue building your professional career.',

      primaryLabel:
        'Explore Jobs',

      primaryPath:
        '/jobs',

      secondaryLabel:
        'My Dashboard',

      secondaryPath:
        '/candidate/dashboard',

      icon:
        BriefcaseBusiness,

    }

  } else if (isAuthenticated) {

    // Safe Fallback for Other Roles
    cta = {

      title:
        'Explore more with HireSmart.',

      description:
        'Discover career opportunities and learn more about our recruitment platform.',

      primaryLabel:
        'Explore Jobs',

      primaryPath:
        '/jobs',

      secondaryLabel:
        'Contact Us',

      secondaryPath:
        '/contact',

      icon:
        BriefcaseBusiness,

    }

  }


  const CTAIcon = cta.icon


  return (
    <section

      id="for-recruiters"

      aria-labelledby="recruiter-section-heading"

      className="
        relative isolate overflow-hidden
        scroll-mt-24
        border-y border-violet-100/70
        bg-linear-to-br
        from-indigo-50/70
        via-white
        to-violet-50/80
        py-16 sm:py-20 lg:py-24
      "
    >

      {/* Decorative Background Glow */}
      <div

        aria-hidden="true"

        className="
          pointer-events-none absolute
          -left-40 -top-40
          h-120 w-120 rounded-full
          bg-indigo-200/30 blur-3xl
        "

      />


      <div

        aria-hidden="true"

        className="
          pointer-events-none absolute
          -bottom-48 -right-32
          h-140 w-140 rounded-full
          bg-violet-200/30 blur-3xl
        "

      />


      {/* Decorative Background Grid */}
      <div

        aria-hidden="true"

        className="
          pointer-events-none absolute inset-0
          bg-size-[48px_48px]
          bg-[linear-gradient(to_right,#8b5cf608_1px,transparent_1px),linear-gradient(to_bottom,#8b5cf608_1px,transparent_1px)]
          mask-[radial-gradient(ellipse_at_center,black,transparent_80%)]
        "

      />


      <div className="
        relative mx-auto max-w-350
        px-4 sm:px-6 lg:px-8
      ">

        {/* Premium Section Header */}
        <AnimatedSection>

          <div className="
            mx-auto max-w-3xl text-center
          ">

            {/* Section Badge */}
            <span className="
              inline-flex items-center gap-2
              rounded-full border border-violet-200
              bg-violet-50 px-4 py-2
              text-xs font-semibold
              text-violet-700
            ">

              <Building2

                size={16}

                aria-hidden="true"

              />

              FOR RECRUITERS & EMPLOYERS

            </span>


            {/* Main Heading */}
            <h2

              id="recruiter-section-heading"

              className="
                mt-6 text-3xl font-bold
                leading-tight tracking-tight
                text-slate-900
                sm:text-4xl lg:text-5xl
              "
            >

              Great teams begin with

              <span className="
                mt-1 block
                bg-linear-to-r
                from-violet-600
                via-purple-600
                to-indigo-600
                bg-clip-text text-transparent
              ">

                the right talent.

              </span>

            </h2>


            {/* Section Description */}
            <p className="
              mx-auto mt-5 max-w-2xl
              text-sm leading-relaxed
              text-slate-500 sm:text-base
            ">

              Simplify your recruitment workflow.
              Publish opportunities, manage incoming
              applications, and discover suitable
              candidates for your growing team.

            </p>

          </div>

        </AnimatedSection>


        {/* Main Recruitment Feature Layout */}
        <div className="
          mt-12 grid gap-8
          lg:mt-16 lg:grid-cols-2
          lg:items-start lg:gap-12
        ">

          {/* Left: Interactive Feature Cards */}
          <AnimatedSection

            direction="right"

            duration={0.65}

            className="min-w-0"

          >

            <div>

              <h3 className="
                text-xl font-bold
                tracking-tight text-slate-900
                sm:text-2xl
              ">

                Powerful tools for modern recruitment

              </h3>


              <p className="
                mt-2 text-sm leading-relaxed
                text-slate-500
              ">

                Select a feature to explore
                an interactive recruitment
                workspace preview.

              </p>

            </div>


            {/* Recruitment Feature Cards */}
            <div

              role="group"

              aria-label="Recruitment features"

              className="mt-6 space-y-3"

            >

              {recruitmentFeatures.map((feature) => (

                <RecruitmentFeatureCard

                  key={feature.id}

                  feature={feature}

                  isActive={
                    selectedFeature.id === feature.id
                  }

                  onSelect={setActiveFeature}

                />

              ))}

            </div>


            {/* Role-Based CTA Panel */}
            <div className="
              relative isolate mt-6
              overflow-hidden rounded-2xl
              border border-violet-100
              bg-white p-5 shadow-sm
              sm:p-6
            ">

              {/* Decorative CTA Glow */}
              <div

                aria-hidden="true"

                className="
                  pointer-events-none absolute
                  -right-20 -top-20
                  -z-10 h-56 w-56
                  rounded-full
                  bg-violet-100/70 blur-3xl
                "

              />


              {loading ? (

                // Authentication Loading State
                <div

                  role="status"

                  className="
                    flex min-h-36
                    flex-col items-center
                    justify-center gap-3
                  "

                >

                  <LoaderCircle

                    size={28}

                    className="
                      text-violet-600
                      motion-safe:animate-spin
                    "

                    aria-hidden="true"

                  />


                  <p className="
                    text-sm font-medium
                    text-slate-500
                  ">

                    Preparing your workspace...

                  </p>

                </div>

              ) : (

                <>

                  {/* CTA Heading */}
                  <div className="
                    flex items-start gap-3
                  ">

                    <div className="
                      flex h-12 w-12 shrink-0
                      items-center justify-center
                      rounded-xl bg-violet-100
                      text-violet-600
                    ">

                      <CTAIcon

                        size={24}

                        strokeWidth={1.8}

                        aria-hidden="true"

                      />

                    </div>


                    <div className="min-w-0 flex-1">

                      <h4 className="
                        text-base font-bold
                        leading-snug text-slate-900
                        sm:text-lg
                      ">

                        {cta.title}

                      </h4>


                      <p className="
                        mt-2 text-sm leading-relaxed
                        text-slate-500
                      ">

                        {cta.description}

                      </p>

                    </div>

                  </div>


                  {/* CTA Action Buttons */}
                  <div className="
                    mt-5 flex flex-col
                    gap-3 sm:flex-row
                    sm:flex-wrap
                  ">

                    {/* Primary Action */}
                    <Link

                      to={cta.primaryPath}

                      className="
                        group inline-flex
                        items-center justify-center
                        gap-2 rounded-xl
                        bg-linear-to-r
                        from-violet-600
                        to-indigo-600
                        px-5 py-3.5
                        text-center text-sm
                        font-semibold text-white
                        shadow-md shadow-violet-200/70
                        transition-shadow
                        hover:shadow-violet-300/80

                        focus-visible:outline-2
                        focus-visible:outline-offset-2
                        focus-visible:outline-violet-600
                      "

                    >

                      {cta.primaryLabel}


                      <ArrowRight

                        size={17}

                        aria-hidden="true"

                        className="
                          shrink-0
                          transition-transform
                          motion-safe:group-hover:translate-x-1
                        "

                      />

                    </Link>


                    {/* Secondary Action */}
                    <Link

                      to={cta.secondaryPath}

                      className="
                        inline-flex items-center
                        justify-center rounded-xl
                        border border-violet-200
                        bg-white px-5 py-3.5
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

          </AnimatedSection>


          {/* Right: Animated Recruitment Preview */}
          <AnimatedSection

            direction="left"

            duration={0.75}

            delay={0.12}

            className="min-w-0"

          >

            <RecruitmentPreview

              activeFeature={selectedFeature.id}

            />

          </AnimatedSection>

        </div>


        {/* Recruitment Highlights */}
        <AnimatedSection delay={0.15}>

          <div className="
            mt-10 grid gap-4
            md:grid-cols-3
            lg:mt-14 lg:gap-5
          ">

            {recruitmentHighlights.map((highlight) => {

              const HighlightIcon =
                highlight.icon

              return (

                <div

                  key={highlight.id}

                  className="
                    flex items-start gap-3
                    rounded-2xl
                    border border-violet-100/80
                    bg-white/85 p-4
                    transition-shadow
                    hover:shadow-sm sm:p-5
                  "

                >

                  <div className={`
                    flex h-11 w-11 shrink-0
                    items-center justify-center
                    rounded-xl

                    ${highlight.iconClassName}
                  `}>

                    <HighlightIcon

                      size={22}

                      strokeWidth={1.8}

                      aria-hidden="true"

                    />

                  </div>


                  <div className="min-w-0 flex-1">

                    <h3 className="
                      text-sm font-bold
                      text-slate-900
                    ">

                      {highlight.title}

                    </h3>


                    <p className="
                      mt-1.5 text-xs
                      leading-relaxed
                      text-slate-500
                      sm:text-sm
                    ">

                      {highlight.description}

                    </p>

                  </div>

                </div>

              )

            })}

          </div>

        </AnimatedSection>

      </div>

    </section>
  )
}


export default RecruiterSection
