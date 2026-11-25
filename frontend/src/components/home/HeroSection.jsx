
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'

import {
  Search,
  MapPin,
  Sparkles,
  ArrowRight,
  BriefcaseBusiness,
  ScanLine,
  CheckCircle2,
} from 'lucide-react'

import useAuth from '@/hooks/useAuth'
import AnimatedSection from '@/components/ui/AnimatedSection'
import ResumeAnalysisDemo from '@/components/home/ResumeAnalysisDemo'


const popularSearches = [
  'Java Developer',
  'Python Developer',
  'React Developer',
  'Data Analyst',
]


function HeroSection() {
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion()

  const { user, isAuthenticated, loading } = useAuth()

  const [keyword, setKeyword] = useState('')
  const [location, setLocation] = useState('')

  const isCandidate =
    isAuthenticated && user?.role === 'CANDIDATE'

  const isRecruiter =
    isAuthenticated && user?.role === 'RECRUITER'


  function handleSearch(event) {
    event.preventDefault()

    const params = new URLSearchParams()

    if (keyword.trim()) {
      params.set('search', keyword.trim())
    }

    if (location.trim()) {
      params.set('location', location.trim())
    }

    const query = params.toString()

    navigate(query ? `/jobs?${query}` : '/jobs')
  }


  function handlePopularSearch(value) {
    const params = new URLSearchParams({
      search: value,
    })

    navigate(`/jobs?${params.toString()}`)
  }


  return (
    <section
      className="
        relative isolate overflow-hidden
        border-b border-slate-100
        bg-linear-to-br
        from-white via-violet-50/50 to-indigo-50
      "
    >

      {/* Background Grid */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          bg-[linear-gradient(to_right,#8b5cf609_1px,transparent_1px),linear-gradient(to_bottom,#8b5cf609_1px,transparent_1px)]
          bg-size-[48px_48px]
        "
      />


      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-32 -top-40
          h-140 w-140 rounded-full
          bg-violet-200/40 blur-3xl
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-40 -left-32
          h-110 w-110 rounded-full
          bg-indigo-200/25 blur-3xl
        "
      />


      <div className="relative mx-auto max-w-350 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">

        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">

          {/* Left Content */}
          <div className="min-w-0">

            {/* Hero Badge */}
            <AnimatedSection direction="up">

              <div
                className="
                  inline-flex items-center gap-2
                  rounded-full border border-violet-200
                  bg-white/80 px-4 py-2
                  text-xs font-semibold text-violet-700
                  shadow-sm sm:text-sm
                "
              >

                <motion.span
                  initial={false}
                  animate={
                    reduceMotion
                      ? { scale: 1 }
                      : { scale: [0.8, 1.25, 1] }
                  }
                  transition={{ duration: reduceMotion ? 0 : 0.8 }}
                >
                  <Sparkles size={15} />
                </motion.span>

                Your Next Career Starts Here

              </div>

            </AnimatedSection>


            {/* Heading */}
            <AnimatedSection delay={0.1}>

              <h1 className="mt-5 text-4xl font-bold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl xl:text-[54px]">

                Find the right job.

                <span
                  className="
                    mt-2 block bg-linear-to-r
                    from-violet-600 to-indigo-600
                    bg-clip-text text-transparent
                  "
                >
                  Build a better future.
                </span>

              </h1>

            </AnimatedSection>


            {/* Description */}
            <AnimatedSection delay={0.2}>

              <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">

                Discover meaningful career opportunities,
                understand your skills and connect with
                the right employers — all in one place.

              </p>

            </AnimatedSection>


            {/* Main Job Search */}
            <AnimatedSection delay={0.3}>

              <div
                className="
                  mt-7 rounded-2xl border border-slate-200
                  bg-white p-3 shadow-xl
                  shadow-violet-100/70 sm:p-4
                "
              >

                <h2 className="mb-3 px-1 text-sm font-bold text-slate-900">
                  Find your next opportunity
                </h2>

                <form
                  onSubmit={handleSearch}
                  className="grid gap-3 sm:grid-cols-2"
                >

                  {/* Job Title */}
                  <div
                    className="
                      flex min-w-0 items-center gap-3
                      rounded-xl border border-slate-200
                      bg-slate-50/70 px-3 py-3
                      focus-within:border-violet-400
                      focus-within:ring-2
                      focus-within:ring-violet-100
                    "
                  >

                    <Search
                      size={20}
                      className="shrink-0 text-violet-600"
                    />

                    <div className="min-w-0 flex-1">

                      <label
                        htmlFor="job-keyword"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Job title or keyword
                      </label>

                      <input
                        id="job-keyword"
                        type="text"
                        value={keyword}
                        maxLength={150}
                        onChange={(event) => setKeyword(event.target.value)}
                        placeholder="e.g. Java Developer"
                        className="
                          mt-1 w-full bg-transparent
                          text-sm text-slate-800
                          outline-none
                          placeholder:text-slate-400
                        "
                      />

                    </div>

                  </div>


                  {/* Location */}
                  <div
                    className="
                      flex min-w-0 items-center gap-3
                      rounded-xl border border-slate-200
                      bg-slate-50/70 px-3 py-3
                      focus-within:border-violet-400
                      focus-within:ring-2
                      focus-within:ring-violet-100
                    "
                  >

                    <MapPin
                      size={20}
                      className="shrink-0 text-violet-600"
                    />

                    <div className="min-w-0 flex-1">

                      <label
                        htmlFor="job-location"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Location
                      </label>

                      <input
                        id="job-location"
                        type="text"
                        value={location}
                        maxLength={150}
                        onChange={(event) => setLocation(event.target.value)}
                        placeholder="e.g. Pune"
                        className="
                          mt-1 w-full bg-transparent
                          text-sm text-slate-800
                          outline-none
                          placeholder:text-slate-400
                        "
                      />

                    </div>

                  </div>


                  <motion.button
                    type="submit"
                    whileHover={
                      reduceMotion ? undefined : { scale: 1.015 }
                    }
                    whileTap={
                      reduceMotion ? undefined : { scale: 0.98 }
                    }
                    className="
                      group inline-flex items-center
                      justify-center gap-3 rounded-xl
                      bg-linear-to-r from-violet-600
                      to-indigo-600 px-6 py-3.5
                      text-sm font-semibold text-white
                      shadow-md shadow-violet-200
                      focus-visible:outline-2
                      focus-visible:outline-offset-2
                      focus-visible:outline-violet-600
                      sm:col-span-2
                    "
                  >

                    <Search size={19} />

                    Search Jobs

                    <ArrowRight
                      size={17}
                      className="transition-transform motion-safe:group-hover:translate-x-1"
                    />

                  </motion.button>

                </form>

              </div>

            </AnimatedSection>


            {/* Popular Searches */}
            <AnimatedSection delay={0.4}>

              <div className="mt-4 flex flex-wrap items-center gap-2">

                <span className="text-xs font-medium text-slate-500">
                  Popular:
                </span>

                {popularSearches.map((item) => (

                  <motion.button
                    key={item}
                    type="button"
                    whileHover={
                      reduceMotion ? undefined : { y: -2 }
                    }
                    whileTap={
                      reduceMotion ? undefined : { scale: 0.96 }
                    }
                    onClick={() => handlePopularSearch(item)}
                    className="
                      rounded-full border border-slate-200
                      bg-white px-3 py-1.5
                      text-xs font-medium text-slate-600
                      transition-colors
                      hover:border-violet-300
                      hover:bg-violet-50
                      hover:text-violet-700
                      focus-visible:outline-2
                      focus-visible:outline-violet-600
                    "
                  >
                    {item}
                  </motion.button>

                ))}

              </div>

            </AnimatedSection>


            {/* Secondary Actions */}
            <AnimatedSection delay={0.5}>

              <div className="mt-6 flex flex-wrap items-center gap-3">

                {!loading && (

                  <Link
                    to={
                      isRecruiter
                        ? '/recruiter/post-job'
                        : isCandidate
                          ? '/candidate/resumes'
                          : '/register'
                    }
                    className="
                      group inline-flex items-center
                      gap-2 rounded-xl border
                      border-violet-200 bg-violet-50
                      px-4 py-3 text-sm font-semibold
                      text-violet-700
                      transition-colors hover:bg-violet-100
                    "
                  >

                    {isRecruiter
                      ? <BriefcaseBusiness size={18} />
                      : <ScanLine size={18} />}

                    {isRecruiter
                      ? 'Post a Job'
                      : isCandidate
                        ? 'My Resumes'
                        : 'Get Started'}

                    <ArrowRight
                      size={16}
                      className="transition-transform motion-safe:group-hover:translate-x-1"
                    />

                  </Link>

                )}

                <Link
                  to="/jobs"
                  className="
                    rounded-xl px-4 py-3
                    text-sm font-semibold
                    text-slate-600 hover:bg-white
                  "
                >
                  Browse All Jobs
                </Link>

              </div>

            </AnimatedSection>


            {/* Platform Features */}
            <AnimatedSection delay={0.6}>

              <div className="mt-6 flex flex-wrap gap-x-4 gap-y-3 text-xs font-medium text-slate-500">

                {[
                  'Smart Job Search',
                  'Resume Intelligence',
                  'Skill-Based Matching',
                ].map((item) => (

                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5"
                  >

                    <CheckCircle2
                      size={15}
                      className="text-emerald-500"
                    />

                    {item}

                  </span>

                ))}

              </div>

            </AnimatedSection>

          </div>


          {/* Animated Resume Demonstration */}
          <AnimatedSection
            direction="left"
            delay={0.2}
            duration={0.8}
          >

            <ResumeAnalysisDemo />

          </AnimatedSection>

        </div>

      </div>

    </section>
  )
}

export default HeroSection
