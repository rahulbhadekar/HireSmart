
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'

import {
  BriefcaseBusiness,
  ArrowUpRight,
  ArrowRight,
  ArrowUp,
  Sparkles,
  Globe,
  HeartHandshake,
  Target,
} from 'lucide-react'

import useAuth from '@/hooks/useAuth'
import AnimatedSection from '@/components/ui/AnimatedSection'


function Footer() {
  const { user, isAuthenticated, loading } = useAuth()
  const reduceMotion = useReducedMotion()

  const isCandidate =
    isAuthenticated && user?.role === 'CANDIDATE'

  const isRecruiter =
    isAuthenticated && user?.role === 'RECRUITER'


  const candidateLinks = [
    { label: 'Find Jobs', path: '/jobs' },

    ...(isCandidate
      ? [
          { label: 'My Dashboard', path: '/candidate/dashboard' },
          { label: 'My Resumes', path: '/candidate/resumes' },
          { label: 'Saved Jobs', path: '/candidate/saved-jobs' },
          { label: 'My Applications', path: '/candidate/applications' },
        ]
      : !isAuthenticated && !loading
        ? [
            { label: 'Create an Account', path: '/register' },
            { label: 'Candidate Login', path: '/login' },
          ]
        : []),
  ]


  const recruiterLinks = isRecruiter
    ? [
        { label: 'Recruiter Dashboard', path: '/recruiter/dashboard' },
        { label: 'Post a Job', path: '/recruiter/post-job' },
        { label: 'Manage Jobs', path: '/recruiter/jobs' },
        { label: 'Applications', path: '/recruiter/applications' },
        { label: 'Company Profile', path: '/recruiter/company' },
      ]
    : !isAuthenticated && !loading
      ? [
          { label: 'Join as a Recruiter', path: '/register' },
          { label: 'Recruiter Login', path: '/login' },
          { label: 'Contact Us', path: '/contact' },
        ]
      : [
          { label: 'Recruitment Enquiries', path: '/contact' },
        ]


  const companyLinks = [
    { label: 'About HireSmart', path: '/about' },
    { label: 'Contact Us', path: '/contact' },
    { label: 'Help & Support', path: '/contact' },

    ...(isCandidate
      ? [{ label: 'Account Settings', path: '/candidate/settings' }]
      : isRecruiter
        ? [{ label: 'Account Settings', path: '/recruiter/settings' }]
        : []),
  ]


  const footerGroups = [
    {
      title: 'For Candidates',
      links: candidateLinks,
    },
    {
      title: 'For Recruiters',
      links: recruiterLinks,
    },
    {
      title: 'Company & Support',
      links: companyLinks,
    },
  ]


  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'instant' : 'smooth',
    })
  }


  return (
    <footer className="relative isolate overflow-hidden bg-[#080b1c] text-slate-400">

      {/* Premium Background Grid */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)]
          bg-size-[48px_48px]
        "
      />

      {/* Purple Background Glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -left-48 top-0 h-120 w-120
          rounded-full bg-violet-700/15 blur-3xl
        "
      />

      {/* Blue Background Glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-56 -right-32 h-120 w-120
          rounded-full bg-indigo-700/15 blur-3xl
        "
      />

      <div className="relative mx-auto max-w-350 px-4 pb-7 pt-10 sm:px-6 lg:px-8 lg:pt-14">

        {/* Premium CTA Section */}
        <AnimatedSection duration={0.7}>

          <div
            className="
              relative isolate overflow-hidden
              rounded-3xl border border-violet-400/20
              bg-linear-to-r from-violet-950
              via-violet-900 to-indigo-900
              p-6 sm:p-8 lg:p-10
            "
          >

            {/* Decorative Rings */}
            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -right-12 -top-36 h-96 w-96
                rounded-full border border-white/10
              "
            />

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -right-4 -top-24 h-72 w-72
                rounded-full border border-white/10
              "
            />

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -right-32 -bottom-40 h-96 w-96
                rounded-full bg-violet-400/15 blur-3xl
              "
            />

            <div className="relative flex flex-col justify-between gap-7 lg:flex-row lg:items-center">

              {/* CTA Content */}
              <div className="max-w-2xl">

                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-violet-300">

                  <Sparkles size={16} />

                  YOUR NEXT CHAPTER STARTS HERE

                </span>

                <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">

                  {isRecruiter
                    ? 'Great teams begin with the right talent.'
                    : 'Great careers begin with the right opportunity.'}

                </h2>

                <p className="mt-3 text-sm leading-relaxed text-violet-200 sm:text-base">

                  {isRecruiter
                    ? 'Connect with talented professionals and build your next great team.'
                    : 'Discover your potential, find meaningful work and build your future with HireSmart.'}

                </p>

              </div>

              {/* CTA Buttons */}
              <div className="flex shrink-0 flex-wrap items-center gap-3">

                <motion.div
                  whileHover={reduceMotion ? undefined : { y: -3 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                >

                  <Link
                    to={isRecruiter ? '/recruiter/post-job' : '/jobs'}
                    className="
                      group inline-flex items-center
                      justify-center gap-2 rounded-xl
                      bg-white px-5 py-3.5
                      text-sm font-bold text-violet-800
                      shadow-lg shadow-black/10
                      transition-colors hover:bg-violet-50
                      focus-visible:outline-2
                      focus-visible:outline-offset-4
                      focus-visible:outline-white
                    "
                  >

                    {isRecruiter ? 'Post a Job' : 'Explore Jobs'}

                    <ArrowUpRight
                      size={18}
                      className="
                        transition-transform
                        motion-safe:group-hover:-translate-y-0.5
                        motion-safe:group-hover:translate-x-0.5
                      "
                    />

                  </Link>

                </motion.div>


                {!loading && (
                  <Link
                    to={
                      isCandidate
                        ? '/candidate/dashboard'
                        : isRecruiter
                          ? '/recruiter/dashboard'
                          : '/register'
                    }
                    className="
                      inline-flex items-center
                      justify-center gap-2 rounded-xl
                      border border-white/25
                      bg-white/5 px-5 py-3.5
                      text-sm font-semibold text-white
                      transition-colors hover:bg-white/15
                      focus-visible:outline-2
                      focus-visible:outline-offset-4
                      focus-visible:outline-white
                    "
                  >

                    {isAuthenticated
                      ? 'My Dashboard'
                      : 'Join HireSmart'}

                    <ArrowRight size={16} />

                  </Link>
                )}

              </div>

            </div>

          </div>

        </AnimatedSection>


        {/* Main Footer */}
        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">

          {/* Brand Column */}
          <AnimatedSection delay={0.05}>

            <div>

              <Link
                to="/"
                className="group inline-flex items-center gap-3"
              >

                <div
                  className="
                    flex h-12 w-12 items-center
                    justify-center rounded-2xl
                    bg-linear-to-br from-violet-500
                    to-violet-700 text-white
                    shadow-lg shadow-violet-900/40
                    transition-transform duration-300
                    motion-safe:group-hover:rotate-6
                  "
                >

                  <BriefcaseBusiness size={25} />

                </div>

                <span className="text-2xl font-bold tracking-tight text-white">

                  Hire<span className="text-violet-400">Smart</span>

                </span>

              </Link>


              <p className="mt-5 max-w-xs text-sm leading-7 text-slate-400">

                Empowering talent, connecting opportunities
                and building smarter careers through
                intelligent recruitment solutions.

              </p>


              {/* Platform Values */}
              <div className="mt-5 space-y-3">

                {[
                  {
                    icon: Target,
                    label: 'Skill-focused opportunities',
                  },
                  {
                    icon: HeartHandshake,
                    label: 'Candidate-first experience',
                  },
                  {
                    icon: Globe,
                    label: 'Connected career ecosystem',
                  },
                ].map((item) => {

                  const Icon = item.icon

                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-2.5 text-xs text-slate-400"
                    >

                      <Icon size={15} className="text-violet-400" />

                      {item.label}

                    </div>
                  )

                })}

              </div>

            </div>

          </AnimatedSection>


          {/* Navigation Columns */}
          {footerGroups.map((group, index) => (

            <AnimatedSection
              key={group.title}
              delay={0.1 + index * 0.08}
            >

              <nav aria-label={group.title}>

                <h3 className="flex items-center gap-2 text-sm font-bold text-white">

                  <span className="h-4 w-0.5 rounded-full bg-violet-500" />

                  {group.title}

                </h3>


                <ul className="mt-5 space-y-3.5">

                  {group.links.map((item) => (

                    <li key={item.label}>

                      <Link
                        to={item.path}
                        className="
                          group inline-flex items-center
                          gap-2 text-sm text-slate-400
                          transition-colors duration-200
                          hover:text-violet-300
                          focus-visible:text-violet-300
                          focus-visible:outline-2
                          focus-visible:outline-violet-400
                        "
                      >

                        <span
                          className="
                            transition-transform duration-200
                            motion-safe:group-hover:translate-x-1
                          "
                        >

                          {item.label}

                        </span>

                        <ArrowUpRight
                          size={13}
                          aria-hidden="true"
                          className="
                            opacity-0 transition-opacity
                            group-hover:opacity-100
                            group-focus-visible:opacity-100
                          "
                        />

                      </Link>

                    </li>

                  ))}

                </ul>

              </nav>

            </AnimatedSection>

          ))}

        </div>


        {/* Decorative Divider */}
        <div className="mt-10 h-px bg-linear-to-r from-transparent via-slate-700 to-transparent" />


        {/* Bottom Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-5">

          <p className="text-xs leading-relaxed text-slate-400">

            © {new Date().getFullYear()} HireSmart.
            All rights reserved.

          </p>


          <div className="flex flex-wrap items-center gap-5">

            <div className="inline-flex items-center gap-2 text-xs font-medium text-violet-300">

              <Sparkles size={14} />

              Built for smarter careers

            </div>


            {/* Back To Top Button */}
            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              whileTap={reduceMotion ? undefined : { scale: 0.95 }}
              className="
                group inline-flex items-center
                gap-2 rounded-xl border
                border-slate-700 bg-white/5
                px-3.5 py-2.5 text-xs
                font-medium text-slate-300
                transition-colors
                hover:border-violet-500/50
                hover:bg-violet-500/10
                hover:text-white
                focus-visible:outline-2
                focus-visible:outline-violet-400
              "
            >

              Back to Top

              <ArrowUp
                size={15}
                className="
                  transition-transform
                  motion-safe:group-hover:-translate-y-0.5
                "
              />

            </motion.button>

          </div>

        </div>

      </div>

    </footer>
  )
}

export default Footer
