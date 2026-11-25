
import { Link } from 'react-router-dom'

import {
  Code2,
  BrainCircuit,
  Palette,
  Megaphone,
  Landmark,
  UsersRound,
  ShieldCheck,
  Cloud,
  ArrowUpRight,
  ArrowRight,
} from 'lucide-react'

import AnimatedSection from '@/components/ui/AnimatedSection'


const categories = [
  {
    title: 'Software Development',
    keyword: 'Software',
    description: 'Build modern applications',
    icon: Code2,
    color: 'bg-violet-50 text-violet-600',
  },
  {
    title: 'AI & Data Science',
    keyword: 'Data',
    description: 'Explore intelligent solutions',
    icon: BrainCircuit,
    color: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'UI/UX Design',
    keyword: 'Design',
    description: 'Create digital experiences',
    icon: Palette,
    color: 'bg-pink-50 text-pink-600',
  },
  {
    title: 'Sales & Marketing',
    keyword: 'Marketing',
    description: 'Grow brands and businesses',
    icon: Megaphone,
    color: 'bg-orange-50 text-orange-600',
  },
  {
    title: 'Finance & Accounting',
    keyword: 'Finance',
    description: 'Manage financial operations',
    icon: Landmark,
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    title: 'Human Resources',
    keyword: 'Human Resources',
    description: 'Build and support teams',
    icon: UsersRound,
    color: 'bg-amber-50 text-amber-600',
  },
  {
    title: 'Cyber Security',
    keyword: 'Security',
    description: 'Protect digital systems',
    icon: ShieldCheck,
    color: 'bg-indigo-50 text-indigo-600',
  },
  {
    title: 'Cloud & DevOps',
    keyword: 'DevOps',
    description: 'Develop scalable infrastructure',
    icon: Cloud,
    color: 'bg-cyan-50 text-cyan-600',
  },
]


function JobCategories() {
  return (
    <section className="border-t border-slate-100 bg-white">

      <div className="mx-auto max-w-350 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">

        {/* Section Heading */}
        <AnimatedSection>

          <div className="mx-auto max-w-2xl text-center">

            <span className="text-xs font-bold uppercase tracking-widest text-violet-600">
              Explore Opportunities
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Explore Jobs by Category
            </h2>

            <p className="mt-4 leading-relaxed text-slate-500">
              Discover career opportunities across different
              industries and find a field that matches
              your interests.
            </p>

          </div>

        </AnimatedSection>


        {/* Animated Category Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {categories.map((category, index) => {
            const Icon = category.icon

            const params = new URLSearchParams({
              search: category.keyword,
            })

            return (
              <AnimatedSection
                key={category.title}
                delay={(index % 4) * 0.09}
                duration={0.5}
                className="h-full"
              >

                <Link
                  to={`/jobs?${params.toString()}`}
                  className="
                    group relative block h-full
                    rounded-2xl border border-slate-200
                    bg-white p-6
                    transition-all duration-300
                    motion-safe:hover:-translate-y-1.5
                    hover:border-violet-300
                    hover:shadow-xl
                    hover:shadow-violet-100/70
                    focus-visible:outline-2
                    focus-visible:outline-violet-600
                  "
                >

                  <ArrowUpRight
                    size={19}
                    className="
                      absolute right-5 top-5
                      text-slate-300 transition-all
                      group-hover:text-violet-600
                      motion-safe:group-hover:-translate-y-1
                      motion-safe:group-hover:translate-x-1
                    "
                  />

                  <div
                    className={`
                      inline-flex h-14 w-14
                      items-center justify-center
                      rounded-xl transition-transform
                      duration-300
                      motion-safe:group-hover:scale-110
                      ${category.color}
                    `}
                  >

                    <Icon size={27} />

                  </div>

                  <h3
                    className="
                      mt-5 text-base font-semibold
                      text-slate-900 transition-colors
                      group-hover:text-violet-700
                    "
                  >
                    {category.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    {category.description}
                  </p>

                  <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-violet-600">

                    Explore Jobs

                    <ArrowRight
                      size={14}
                      className="transition-transform motion-safe:group-hover:translate-x-1"
                    />

                  </div>

                </Link>

              </AnimatedSection>
            )
          })}

        </div>


        {/* Browse Jobs */}
        <AnimatedSection delay={0.1}>

          <div className="mt-10 text-center">

            <Link
              to="/jobs"
              className="
                group inline-flex items-center
                justify-center gap-2 rounded-xl
                border border-violet-200
                bg-white px-6 py-3
                text-sm font-semibold text-violet-700
                transition-colors hover:bg-violet-50
              "
            >

              Browse All Jobs

              <ArrowRight
                size={18}
                className="transition-transform motion-safe:group-hover:translate-x-1"
              />

            </Link>

          </div>

        </AnimatedSection>

      </div>

    </section>
  )
}

export default JobCategories
