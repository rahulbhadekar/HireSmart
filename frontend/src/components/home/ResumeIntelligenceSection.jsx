
import { useState } from 'react'
import { Link } from 'react-router-dom'

import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  FileText,
  Target,
  LoaderCircle,
  BriefcaseBusiness,
} from 'lucide-react'

import useAuth from '@/hooks/useAuth'

import AnimatedSection from '@/components/ui/AnimatedSection'

import IntelligenceFeatureCard from './intelligence/IntelligenceFeatureCard'

import IntelligencePreview from './intelligence/IntelligencePreview'

import {
  intelligenceFeatures,
  DEFAULT_INTELLIGENCE_FEATURE,
} from './intelligence/intelligenceFeatures'


function ResumeIntelligenceSection() {
  const {
    user,
    loading,
    isAuthenticated,
  } = useAuth()


  const [activeFeature, setActiveFeature] = useState(
    DEFAULT_INTELLIGENCE_FEATURE
  )


  const selectedFeature =
    intelligenceFeatures.find(
      (feature) => feature.id === activeFeature
    ) ?? intelligenceFeatures[0]


  const isCandidate =
    isAuthenticated && user?.role === 'CANDIDATE'

  const isRecruiter =
    isAuthenticated && user?.role === 'RECRUITER'


  // Role-Based CTA Configuration
  let primaryCTA = {
    label: 'Get Started for Free',
    path: '/register',
    icon: Sparkles,
  }

  let secondaryCTA = {
    label: 'Sign In',
    path: '/login',
  }


  if (isCandidate) {

    primaryCTA = {
      label: `Explore ${selectedFeature.title}`,
      path: selectedFeature.route,
      icon: selectedFeature.icon,
    }

    secondaryCTA = {
      label: 'My Resumes',
      path: '/candidate/resumes',
    }

  } else if (isRecruiter) {

    primaryCTA = {
      label: 'Explore Recruitment Tools',
      path: '/recruiter/dashboard',
      icon: BriefcaseBusiness,
    }

    secondaryCTA = {
      label: 'Post a Job',
      path: '/recruiter/post-job',
    }

  } else if (isAuthenticated) {

    primaryCTA = {
      label: 'Explore Jobs',
      path: '/jobs',
      icon: BriefcaseBusiness,
    }

    secondaryCTA = {
      label: 'Contact Us',
      path: '/contact',
    }

  }


  const CTAIcon = primaryCTA.icon


  return (
    <section
      id="resume-intelligence"
      aria-labelledby="resume-intelligence-heading"
      className="
        relative isolate overflow-hidden
        scroll-mt-24
        border-y border-violet-100/70
        bg-linear-to-br
        from-violet-50/80 via-white
        to-indigo-50/60
        py-16 sm:py-20 lg:py-24
      "
    >

      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -left-48 top-24 h-120 w-120
          rounded-full bg-violet-200/30
          blur-3xl
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-48 -right-32 h-120 w-120
          rounded-full bg-indigo-200/30
          blur-3xl
        "
      />


      {/* Background Grid */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          opacity-40
          [background-image:linear-gradient(to_right,#ede9fe_1px,transparent_1px),linear-gradient(to_bottom,#ede9fe_1px,transparent_1px)]
          [background-size:48px_48px]
          [mask-image:linear-gradient(to_bottom,black,transparent)]
        "
      />


      <div className="relative mx-auto max-w-350 px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <AnimatedSection>

          <div className="mx-auto max-w-3xl text-center">

            <span className="
              inline-flex items-center gap-2
              rounded-full border border-violet-200
              bg-white/80 px-4 py-2
              text-xs font-semibold text-violet-700
              shadow-sm
            ">

              <Sparkles size={15} aria-hidden="true" />

              RESUME INTELLIGENCE

            </span>


            <h2
              id="resume-intelligence-heading"
              className="
                mt-6 text-3xl font-bold
                leading-tight tracking-tight
                text-slate-900
                sm:text-4xl lg:text-5xl
              "
            >

              Turn your resume into

              <span className="
                mt-1 block bg-linear-to-r
                from-violet-600 via-purple-600
                to-indigo-600
                bg-clip-text text-transparent
              ">

                your career advantage.

              </span>

            </h2>


            <p className="
              mx-auto mt-5 max-w-2xl
              text-sm leading-relaxed
              text-slate-500 sm:text-base
            ">

              Understand your professional strengths,
              identify missing skills and discover
              opportunities that align with your
              technical profile.

            </p>

          </div>

        </AnimatedSection>


        {/* Main Interactive Layout */}
        <div className="
          mt-12 grid items-start gap-8
          lg:mt-16 lg:grid-cols-2 lg:gap-12
        ">

          {/* Left Side: Feature Selection */}
          <AnimatedSection
            direction="right"
            duration={0.65}
          >

            <div className="min-w-0">

              <div className="mb-5">

                <h3 className="text-xl font-bold text-slate-900">

                  Explore intelligent career tools

                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-500">

                  Select a feature to explore an
                  interactive sample report.

                </p>

              </div>


              {/* Feature Cards */}
              <div
                role="group"
                aria-label="Resume intelligence features"
                className="space-y-3"
              >

                {intelligenceFeatures.map((feature) => (

                  <IntelligenceFeatureCard
                    key={feature.id}
                    feature={feature}
                    isActive={
                      selectedFeature.id === feature.id
                    }
                    onSelect={setActiveFeature}
                  />

                ))}

              </div>


              {/* Role-Based CTA */}
              <div className="
                mt-6 rounded-2xl
                border border-violet-100
                bg-white/80 p-4
                shadow-sm sm:p-5
              ">

                <h4 className="text-sm font-bold text-slate-800">

                  {loading
                    ? 'Preparing your experience'
                    : isCandidate
                      ? 'Take your next career step'
                      : isRecruiter
                        ? 'Find the right talent'
                        : 'Build your career with HireSmart'}

                </h4>


                <p className="
                  mt-2 text-xs leading-relaxed
                  text-slate-500 sm:text-sm
                ">

                  {loading
                    ? 'Checking your account status.'
                    : isCandidate
                      ? 'Explore your personalized resume intelligence workspace.'
                      : isRecruiter
                        ? 'Manage job opportunities and connect with potential candidates.'
                        : 'Create an account to access your professional career workspace.'}

                </p>


                {loading ? (

                  <div
                    role="status"
                    className="
                      mt-5 flex items-center
                      gap-2 text-sm
                      font-medium text-violet-600
                    "
                  >

                    <LoaderCircle
                      size={18}
                      className="motion-safe:animate-spin"
                      aria-hidden="true"
                    />

                    Loading your workspace...

                  </div>

                ) : (

                  <div className="
                    mt-5 flex flex-col gap-3
                    sm:flex-row sm:flex-wrap
                  ">

                    {/* Primary CTA */}
                    <Link
                      to={primaryCTA.path}
                      className="
                        group inline-flex
                        items-center justify-center
                        gap-2 rounded-xl
                        bg-linear-to-r
                        from-violet-600 to-indigo-600
                        px-5 py-3.5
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

                      <CTAIcon
                        size={17}
                        className="shrink-0"
                        aria-hidden="true"
                      />

                      {primaryCTA.label}

                      <ArrowRight
                        size={17}
                        className="
                          shrink-0 transition-transform
                          motion-safe:group-hover:translate-x-1
                        "
                        aria-hidden="true"
                      />

                    </Link>


                    {/* Secondary CTA */}
                    <Link
                      to={secondaryCTA.path}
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

                      {secondaryCTA.label}

                    </Link>

                  </div>

                )}

              </div>

            </div>

          </AnimatedSection>


          {/* Right Side: Animated Intelligence Report */}
          <AnimatedSection
            direction="left"
            duration={0.75}
            delay={0.12}
            className="min-w-0"
          >

            <IntelligencePreview
              activeFeature={selectedFeature.id}
            />

          </AnimatedSection>

        </div>


        {/* Supporting Feature Highlights */}
        <AnimatedSection delay={0.15}>

          <div className="
            mt-10 grid gap-4
            rounded-2xl border border-violet-100
            bg-white/70 p-5
            sm:grid-cols-3 sm:p-6
            lg:mt-14
          ">

            {/* Privacy Highlight */}
            <div className="flex items-start gap-3">

              <div className="
                flex h-10 w-10 shrink-0
                items-center justify-center
                rounded-xl bg-emerald-50
                text-emerald-600
              ">

                <ShieldCheck size={21} aria-hidden="true" />

              </div>


              <div>

                <h4 className="text-sm font-semibold text-slate-800">

                  Private by Design

                </h4>

                <p className="mt-1 text-xs leading-relaxed text-slate-500">

                  Your personal resume is not
                  displayed in public demos.

                </p>

              </div>

            </div>


            {/* Resume Analysis Highlight */}
            <div className="flex items-start gap-3">

              <div className="
                flex h-10 w-10 shrink-0
                items-center justify-center
                rounded-xl bg-violet-50
                text-violet-600
              ">

                <FileText size={21} aria-hidden="true" />

              </div>


              <div>

                <h4 className="text-sm font-semibold text-slate-800">

                  Skill-Based Insights

                </h4>

                <p className="mt-1 text-xs leading-relaxed text-slate-500">

                  Understand your resume using
                  structured skill analysis.

                </p>

              </div>

            </div>


            {/* Career Growth Highlight */}
            <div className="flex items-start gap-3">

              <div className="
                flex h-10 w-10 shrink-0
                items-center justify-center
                rounded-xl bg-blue-50
                text-blue-600
              ">

                <Target size={21} aria-hidden="true" />

              </div>


              <div>

                <h4 className="text-sm font-semibold text-slate-800">

                  Career-Focused Guidance

                </h4>

                <p className="mt-1 text-xs leading-relaxed text-slate-500">

                  Identify practical opportunities
                  for professional improvement.

                </p>

              </div>

            </div>

          </div>

        </AnimatedSection>

      </div>

    </section>
  )
}


export default ResumeIntelligenceSection
