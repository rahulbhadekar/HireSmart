import { Link } from 'react-router-dom'

import {
  ArrowRight,
  BrainCircuit,
  BriefcaseBusiness,
  Users,
  Target,
  Eye,
  ShieldCheck,
  Sparkles,
  Search,
  FileText,
  Code2,
  Database,
  Layers,
  CheckCircle2,
  Zap
} from 'lucide-react'

const features = [
  {
    icon: BrainCircuit,
    title: 'Intelligent Job Matching',
    description:
      'Discover opportunities using skill-based matching and job-related evidence.',
  },
  {
    icon: FileText,
    title: 'Resume Analysis',
    description:
      'Understand your resume, identify skill gaps and discover areas for improvement.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Career Opportunities',
    description:
      'Explore active job listings and find opportunities that align with your career goals.',
  },
  {
    icon: Users,
    title: 'Recruiter Workspace',
    description:
      'Review recruitment statistics and evaluate candidate matching results.',
  },
  {
    icon: ShieldCheck,
    title: 'Privacy-Aware Design',
    description:
      'Role-based access and privacy controls help protect candidate information.',
  },
  {
    icon: Zap,
    title: 'Simplified Job Search',
    description:
      'Search, filter, save and apply for opportunities through one platform.',
  },
]

const steps = [
  {
    number: '01',
    icon: Users,
    title: 'Create Your Profile',
    description:
      'Build your professional profile and showcase your skills, education and experience.',
  },
  {
    number: '02',
    icon: BrainCircuit,
    title: 'Discover Your Potential',
    description:
      'Analyze your resume and understand how your skills align with job requirements.',
  },
  {
    number: '03',
    icon: Search,
    title: 'Explore Opportunities',
    description:
      'Find relevant jobs, review requirements and save interesting opportunities.',
  },
  {
    number: '04',
    icon: BriefcaseBusiness,
    title: 'Take the Next Step',
    description:
      'Apply for suitable roles and track your application progress.',
  },
]

const technologies = [
  {
    name: 'React',
    category: 'Frontend',
    icon: Code2,
  },
  {
    name: 'Django',
    category: 'Backend',
    icon: Layers,
  },
  {
    name: 'PostgreSQL',
    category: 'Database',
    icon: Database,
  },
  {
    name: 'Python',
    category: 'Programming',
    icon: Code2,
  },
  {
    name: 'REST API',
    category: 'Communication',
    icon: Zap,
  },
  {
    name: 'TF-IDF & Cosine Similarity',
    category: 'Text Matching',
    icon: BrainCircuit,
  },
]

const candidateBenefits = [
  'Professional profile management',
  'Resume analysis and improvement suggestions',
  'Skill gap identification',
  'Job recommendations',
  'Saved jobs and application tracking',
]

const recruiterBenefits = [
  'Dedicated recruiter workspace',
  'Recruitment statistics dashboard',
  'Professional profile management',
  'Explainable candidate matching',
  'Evidence-based candidate evaluation',
]

function SectionHeading({
  badge,
  title,
  description,
}) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">

      <span className="inline-flex rounded-full bg-violet-100 px-4 py-2 text-xs font-bold uppercase tracking-widest text-violet-700">
        {badge}
      </span>

      <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
        {title}
      </h2>

      <p className="mt-4 leading-7 text-slate-500">
        {description}
      </p>

    </div>
  )
}

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-white">

      {/* Hero Section */}

      <section className="relative overflow-hidden bg-gradient-to-br from-violet-950 via-violet-800 to-indigo-700 px-4 py-20 text-white md:py-28">

        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-purple-400/20 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-indigo-400/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div>

            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest">

              <Sparkles size={16} />
              About HireSmart

            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">

              Connecting Talent.

              <span className="block text-violet-200">
                Creating Opportunities.
              </span>

            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-violet-100">

              HireSmart is an intelligent recruitment
              platform designed to connect talented
              individuals with meaningful career
              opportunities through technology,
              skill-based matching and transparent
              recruitment tools.

            </p>

            <div className="mt-8 flex flex-wrap gap-4">

              <Link
                to="/jobs"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-violet-700 transition hover:bg-violet-100"
              >
                Explore Jobs
                <ArrowRight size={19} />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 font-semibold transition hover:bg-white/20"
              >
                Contact Us
              </Link>

            </div>

          </div>

          {/* Hero Visual */}

          <div className="relative mx-auto w-full max-w-lg">

            <div className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-xl md:p-9">

              <div className="flex items-center gap-4">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
                  <BrainCircuit size={35} />
                </div>

                <div>
                  <h3 className="text-xl font-bold">
                    Intelligent Recruitment
                  </h3>

                  <p className="mt-1 text-sm text-violet-200">
                    Powered by HireSmart
                  </p>
                </div>

              </div>

              <div className="mt-8 space-y-4">

                {[
                  {
                    icon: FileText,
                    title: 'Resume Intelligence',
                    subtitle: 'Understand professional skills',
                  },
                  {
                    icon: Target,
                    title: 'Skill-Based Matching',
                    subtitle: 'Connect skills with requirements',
                  },
                  {
                    icon: BriefcaseBusiness,
                    title: 'Career Opportunities',
                    subtitle: 'Discover your next role',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/10 p-4 transition hover:bg-white/20"
                  >

                    <item.icon
                      size={26}
                      className="shrink-0 text-violet-200"
                    />

                    <div className="flex-1">

                      <h4 className="font-semibold">
                        {item.title}
                      </h4>

                      <p className="mt-1 text-xs text-violet-200">
                        {item.subtitle}
                      </p>

                    </div>

                    <CheckCircle2
                      size={20}
                      className="text-emerald-300"
                    />

                  </div>
                ))}

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Mission and Vision */}

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">

        <SectionHeading
          badge="Our Purpose"
          title="Building a Smarter Recruitment Experience"
          description="We believe technology should make career discovery simpler, more transparent and more meaningful."
        />

        <div className="grid gap-7 md:grid-cols-2">

          {[
            {
              icon: Target,
              title: 'Our Mission',
              description:
                'To simplify recruitment by helping candidates understand their strengths, discover relevant opportunities and connect with employers through accessible technology.',
            },
            {
              icon: Eye,
              title: 'Our Vision',
              description:
                'To build a recruitment ecosystem where skills, professional potential and transparent evaluation help people make better career and hiring decisions.',
            },
          ].map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-violet-100 bg-gradient-to-br from-violet-50 to-white p-8 transition hover:shadow-xl"
            >

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-600 text-white">
                <item.icon size={30} />
              </div>

              <h3 className="mt-6 text-2xl font-bold text-slate-900">
                {item.title}
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                {item.description}
              </p>

            </article>
          ))}

        </div>

      </section>

      {/* Features */}

      <section className="bg-slate-50 px-4 py-20">

        <div className="mx-auto max-w-7xl">

          <SectionHeading
            badge="Platform Features"
            title="More Than Just a Job Portal"
            description="HireSmart brings career discovery, resume intelligence and recruitment tools together."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {features.map((feature) => (
              <article
                key={feature.title}
                className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-xl"
              >

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-600 transition group-hover:bg-violet-600 group-hover:text-white">
                  <feature.icon size={27} />
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {feature.description}
                </p>

              </article>
            ))}

          </div>

        </div>

      </section>

      {/* How It Works */}

      <section className="mx-auto max-w-7xl px-4 py-20">

        <SectionHeading
          badge="How It Works"
          title="Your Career Journey Starts Here"
          description="Four simple steps to explore your professional potential."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {steps.map((step) => (
            <article
              key={step.number}
              className="relative rounded-2xl border border-slate-200 p-6 transition hover:border-violet-300 hover:shadow-lg"
            >

              <span className="absolute right-5 top-4 text-4xl font-extrabold text-violet-100">
                {step.number}
              </span>

              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-violet-600 text-white">
                <step.icon size={25} />
              </div>

              <h3 className="mt-6 font-bold text-slate-900">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                {step.description}
              </p>

            </article>
          ))}

        </div>

      </section>

      {/* Candidate and Recruiter */}

      <section className="bg-slate-50 px-4 py-20">

        <div className="mx-auto max-w-7xl">

          <SectionHeading
            badge="Built For Everyone"
            title="One Platform, Two Experiences"
            description="Dedicated workspaces for candidates and recruiters."
          />

          <div className="grid gap-7 lg:grid-cols-2">

            {[
              {
                title: 'For Candidates',
                icon: Users,
                benefits: candidateBenefits,
                button: 'Explore Opportunities',
                path: '/jobs',
              },
              {
                title: 'For Recruiters',
                icon: BriefcaseBusiness,
                benefits: recruiterBenefits,
                button: 'Get Started',
                path: '/register',
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
              >

                <item.icon
                  size={35}
                  className="text-violet-600"
                />

                <h3 className="mt-5 text-2xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <div className="mt-6 space-y-4">

                  {item.benefits.map((benefit) => (
                    <div
                      key={benefit}
                      className="flex items-center gap-3 text-sm text-slate-600"
                    >

                      <CheckCircle2
                        size={20}
                        className="shrink-0 text-emerald-500"
                      />

                      {benefit}

                    </div>
                  ))}

                </div>

                <Link
                  to={item.path}
                  className="mt-8 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-semibold text-white transition hover:bg-violet-700"
                >
                  {item.button}
                  <ArrowRight size={18} />
                </Link>

              </article>
            ))}

          </div>

        </div>

      </section>

      {/* Responsible AI */}

      <section className="mx-auto max-w-7xl px-4 py-20">

        <div className="grid items-center gap-10 rounded-3xl bg-gradient-to-br from-violet-950 to-indigo-800 p-8 text-white md:p-12 lg:grid-cols-2">

          <div>

            <BrainCircuit
              size={50}
              className="text-violet-300"
            />

            <h2 className="mt-6 text-3xl font-extrabold">
              Intelligent Technology.
              Human Decisions.
            </h2>

            <p className="mt-5 leading-8 text-violet-100">
              HireSmart uses skill matching,
              experience evaluation and text similarity
              to help explain how available candidate
              evidence relates to job requirements.
            </p>

          </div>

          <div className="space-y-4">

            {[
              'Explainable matching results',
              'Skill and experience evaluation',
              'Privacy-aware candidate access',
              'Human review before hiring decisions',
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/10 p-4"
              >

                <CheckCircle2
                  size={20}
                  className="shrink-0 text-emerald-300"
                />

                <span className="text-sm">
                  {item}
                </span>

              </div>
            ))}

            <p className="text-xs leading-6 text-violet-200">
              Matching scores are decision-support
              indicators, not predictions of job
              performance or automated hiring decisions.
            </p>

          </div>

        </div>

      </section>

      {/* Technology Stack */}

      <section className="bg-slate-50 px-4 py-20">

        <div className="mx-auto max-w-7xl">

          <SectionHeading
            badge="Behind The Platform"
            title="Built With Modern Technology"
            description="A full-stack architecture combining web development, databases and intelligent matching algorithms."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {technologies.map((technology) => (
              <article
                key={technology.name}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-violet-300 hover:shadow-md"
              >

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                  <technology.icon size={24} />
                </div>

                <div>

                  <h3 className="font-bold text-slate-900">
                    {technology.name}
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    {technology.category}
                  </p>

                </div>

              </article>
            ))}

          </div>

        </div>

      </section>

      {/* Developer Section */}

      <section className="mx-auto max-w-5xl px-4 py-20">

        <SectionHeading
          badge="Meet The Developer"
          title="The Developer Behind HireSmart"
          description="An independent full-stack development project focused on solving recruitment challenges."
        />

        <article className="rounded-3xl border border-violet-100 bg-gradient-to-br from-violet-50 to-white p-8 text-center md:p-12">

          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-700 text-3xl font-extrabold text-white shadow-lg">
            RB
          </div>

          <h3 className="mt-6 text-2xl font-extrabold text-slate-900">
            Rahul Bhadekar
          </h3>

          <p className="mt-2 font-semibold text-violet-600">
            Full Stack Developer
          </p>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
            HireSmart was developed with a passion
            for building practical software solutions.
            The project combines frontend development,
            backend engineering, database management
            and intelligent recruitment algorithms
            into a unified application.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-4">

            <a
              href="https://BriefcaseBusiness.com/in/rahul-bhadekar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
            >
              <BriefcaseBusiness size={18} />
              BriefcaseBusiness
            </a>

            <span className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600">
              <Code2 size={18} />
              Independent Project
            </span>

          </div>

        </article>

      </section>

      {/* Final CTA */}

      <section className="bg-gradient-to-r from-violet-700 to-indigo-700 px-4 py-16 text-center text-white">

        <h2 className="text-3xl font-extrabold md:text-4xl">
          Ready to Build Your Future?
        </h2>

        <p className="mx-auto mt-4 max-w-xl leading-7 text-violet-100">
          Discover new opportunities and take
          the next step in your professional journey
          with HireSmart.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">

          <Link
            to="/jobs"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-violet-700 hover:bg-violet-100"
          >
            Find Jobs
            <ArrowRight size={18} />
          </Link>

          <Link
            to="/register"
            className="rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 font-semibold hover:bg-white/20"
          >
            Create Account
          </Link>

        </div>

      </section>

    </main>
  )
}