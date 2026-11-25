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
      <section className="relative overflow-hidden bg-slate-50 px-4 py-24">
        <style>{`
                              @keyframes hsCircuitSignal {
            to {
              stroke-dashoffset: -480;
            }
          }
          @keyframes hsStudioCode {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-45px);
            }
          }
          @keyframes hsStudioAmbient {
            0%, 100% {
              opacity: 0.4;
              transform: scale(1);
            }
            50% {
              opacity: 0.8;
              transform: scale(1.15);
            }
          }
          .hs-studio {
            isolation: isolate;
            color: #f8fafc;
            background:
              radial-gradient(
                ellipse at 5% 40%,
                #172554,
                transparent 55%
              ),
              radial-gradient(
                ellipse at 100% 0%,
                #312064,
                transparent 55%
              ),
              #080e20;
            border: 1px solid #55429b;
            box-shadow:
              0 30px 70px rgba(15, 23, 42, 0.25),
              inset 0 0 45px rgba(99, 102, 241, 0.12);
          }
          .hs-studio-circuits {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            z-index: -1;
            pointer-events: none;
            opacity: 0.55;
          }
          .hs-circuit-track {
            fill: none;
            stroke: #818cf8;
            stroke-width: 0.65;
            opacity: 0.28;
          }
          .hs-circuit-signal {
            fill: none;
            stroke: #67e8f9;
            stroke-width: 1.5;
            stroke-dasharray: 14 226;
            filter: drop-shadow(0 0 5px #22d3ee);
            animation: hsCircuitSignal 6s linear infinite;
          }
          .hs-studio-code {
            position: absolute;
            top: 8%;
            right: 2%;
            z-index: -1;
            pointer-events: none;
            color: #a5b4fc;
            font-family: monospace;
            font-size: 13px;
            line-height: 2.2;
            white-space: pre;
            opacity: 0.09;
            animation: hsStudioCode 18s ease-in-out infinite;
          }
          .hs-studio-ambient {
            position: absolute;
            z-index: -1;
            width: 350px;
            height: 350px;
            border-radius: 50%;
            filter: blur(90px);
            pointer-events: none;
            animation: hsStudioAmbient 8s ease-in-out infinite;
          }
          .hs-studio h3 {
            background-image: linear-gradient(
              90deg,
              #ffffff,
              #c4b5fd,
              #67e8f9
            );
          }
          .hs-studio p {
            color: #cbd5e1;
          }
          .hs-studio .hs-developer-typing {
            color: #67e8f9;
            border-color: #67e8f9;
          }
          .hs-studio .bg-violet-50,
          .hs-studio .bg-violet-100 {
            background: rgba(129, 140, 248, 0.12);
            border-color: rgba(129, 140, 248, 0.3);
            color: #c4b5fd;
          }
          .hs-studio .bg-white {
            background: #111c35;
            border-color: #334155;
            color: #67e8f9;
          }
          .hs-studio .text-violet-600,
          .hs-studio .text-violet-700 {
            color: #a5b4fc;
          }
          .hs-studio-quote {
            background: rgba(129, 140, 248, 0.07);
            border: 1px solid rgba(129, 140, 248, 0.2);
          }
          .hs-studio a {
            border: 1px solid rgba(165, 180, 252, 0.35);
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
          }
          @media (prefers-reduced-motion: reduce) {
            .hs-circuit-signal,
            .hs-studio-code,
            .hs-studio-ambient {
              animation: none;
            }
          }
          @media (max-width: 640px) {
            .hs-studio-code {
              font-size: 10px;
              opacity: 0.06;
            }
            .hs-studio-circuits {
              opacity: 0.35;
            }
          }
                    /* Premium Light Developer Studio */
          @keyframes hsPremiumLightFlow {
            0%, 100% {
              background-position: 0% 50%;
            }
            50% {
              background-position: 100% 50%;
            }
          }
          @keyframes hsPremiumShine {
            0% {
              transform: translateX(-180%) skewX(-25deg);
            }
            100% {
              transform: translateX(600%) skewX(-25deg);
            }
          }
          .hs-studio {
            color: #0f172a;
            background: linear-gradient(
              125deg,
              #ffffff,
              #f3efff,
              #eaf7ff,
              #faf5ff,
              #ffffff
            );
            background-size: 300% 300%;
            animation:
              hsPremiumLightFlow 14s ease infinite;
            border: 1px solid rgba(139, 92, 246, 0.22);
            box-shadow:
              0 30px 80px rgba(99, 102, 241, 0.13),
              0 10px 25px rgba(124, 58, 237, 0.07),
              inset 0 1px 0 rgba(255, 255, 255, 0.95);
          }
          /* Moving glass reflection */
          .hs-studio::before {
            content: "";
            position: absolute;
            inset: 0 auto 0 0;
            width: 28%;
            z-index: -1;
            pointer-events: none;
            background: linear-gradient(
              90deg,
              transparent,
              rgba(255, 255, 255, 0.85),
              transparent
            );
            animation:
              hsPremiumShine 12s linear infinite;
          }
          /* Developer name */
          .hs-studio h3 {
            background-image: linear-gradient(
              100deg,
              #7c3aed,
              #4f46e5,
              #0891b2,
              #7c3aed
            );
            background-size: 250% 250%;
            animation:
              hsPremiumLightFlow 7s ease infinite;
          }
          /* Readable description */
          .hs-studio p {
            color: #475569;
          }
          /* Typing animation */
          .hs-studio .hs-developer-typing {
            color: #6d28d9;
            border-color: #7c3aed;
          }
          /* Circuit animation */
          .hs-studio .hs-studio-circuits {
            opacity: 0.8;
          }
          .hs-studio .hs-circuit-track {
            stroke: #8b5cf6;
            stroke-width: 0.8;
            opacity: 0.22;
          }
          .hs-studio .hs-circuit-signal {
            stroke: #6366f1;
            stroke-width: 1.8;
            stroke-dasharray: 20 240;
            filter:
              drop-shadow(0 0 4px #a78bfa);
            animation-duration: 7s;
          }
          .hs-studio .hs-studio-circuits circle {
            fill: #8b5cf6;
          }
          /* Animated programming code */
          .hs-studio .hs-studio-code {
            color: #6366f1;
            opacity: 0.11;
            font-size: 13px;
            line-height: 2.3;
          }
          /* Soft background lighting */
          .hs-studio .hs-studio-ambient {
            filter: blur(85px);
          }
          .hs-studio .hs-studio-ambient:first-child {
            background: rgba(167, 139, 250, 0.3);
          }
          .hs-studio .hs-studio-ambient:nth-child(2) {
            background: rgba(56, 189, 248, 0.22);
          }
          /* Premium glass badges */
          .hs-studio .bg-violet-50,
          .hs-studio .bg-violet-100 {
            background: rgba(255, 255, 255, 0.65);
            border-color:
              rgba(139, 92, 246, 0.18);
            color: #6d28d9;
            backdrop-filter: blur(10px);
            box-shadow:
              0 4px 12px rgba(124, 58, 237, 0.06);
          }
          /* Floating technology icon cards */
          .hs-studio .bg-white {
            background: rgba(255, 255, 255, 0.95);
            border-color:
              rgba(139, 92, 246, 0.16);
            color: #7c3aed;
            box-shadow:
              0 10px 25px rgba(99, 102, 241, 0.12);
          }
          .hs-studio .text-violet-600,
          .hs-studio .text-violet-700 {
            color: #7c3aed;
          }
          /* Social buttons */
          .hs-studio a {
            border: 1px solid rgba(255, 255, 255, 0.3);
            box-shadow:
              0 8px 20px rgba(79, 70, 229, 0.15);
            transition:
              transform 0.3s ease,
              box-shadow 0.3s ease;
          }
          .hs-studio a:hover {
            box-shadow:
              0 12px 28px rgba(99, 102, 241, 0.25);
          }
          /* Glass quote section */
          .hs-studio .hs-studio-quote {
            background: linear-gradient(
              135deg,
              rgba(255, 255, 255, 0.75),
              rgba(237, 233, 254, 0.55),
              rgba(224, 242, 254, 0.55)
            );
            border: 1px solid rgba(139, 92, 246, 0.16);
            backdrop-filter: blur(12px);
            box-shadow:
              inset 0 1px 0 rgba(255, 255, 255, 0.9),
              0 8px 25px rgba(99, 102, 241, 0.05);
          }
          .hs-studio .hs-studio-quote p {
            color: #475569;
          }
          .hs-studio .hs-studio-quote p:last-child {
            color: #7c3aed;
          }
          /* Mobile optimization */
          @media (max-width: 640px) {
            .hs-studio .hs-studio-code {
              font-size: 10px;
              opacity: 0.06;
            }
            .hs-studio .hs-studio-circuits {
              opacity: 0.45;
            }
          }
          /* Accessibility */
          @media (prefers-reduced-motion: reduce) {
            .hs-studio,
            .hs-studio h3,
            .hs-studio::before {
              animation: none;
            }
          }
          @keyframes hsDeveloperFloat {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
          @keyframes hsDeveloperSpin {
            to { transform: rotate(360deg); }
          }
          @keyframes hsDeveloperGlow {
            0%, 100% { opacity: 0.35; }
            50% { opacity: 0.75; }
          }
          @keyframes hsDeveloperTyping {
            from { width: 0; }
            to { width: 20ch; }
          }
          @keyframes hsDeveloperCursor {
            50% { border-color: transparent; }
          }
          .hs-developer-float {
            animation: hsDeveloperFloat 4s ease-in-out infinite;
          }
          .hs-developer-spin {
            animation: hsDeveloperSpin 9s linear infinite;
          }
          .hs-developer-glow {
            animation: hsDeveloperGlow 4s ease-in-out infinite;
          }
          .hs-developer-typing {
            display: inline-block;
            width: 20ch;
            max-width: 100%;
            overflow: hidden;
            white-space: nowrap;
            border-right: 2px solid #7c3aed;
            font-family: monospace;
            animation:
              hsDeveloperTyping 2.5s steps(20, end) both,
              hsDeveloperCursor 0.8s step-end 5;
          }
          @media (prefers-reduced-motion: reduce) {
            .hs-developer-float,
            .hs-developer-spin,
            .hs-developer-glow,
            .hs-developer-typing {
              animation: none;
            }
            .hs-developer-typing {
              border-right: 0;
            }
          }
        `}</style>
        {/* Animated Background */}
        <div
          aria-hidden="true"
          className="hs-developer-glow pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-violet-300/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="hs-developer-glow pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-indigo-300/40 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl">
          <SectionHeading
            badge="Meet The Developer"
            title="The Developer Behind HireSmart"
            description="Turning ideas into intelligent digital experiences through technology, creativity and continuous learning."
          />
          <article className="hs-studio relative overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:p-14">
            {/* Premium Developer Studio Background */}
            <div
              aria-hidden="true"
              className="hs-studio-ambient -left-24 top-10 bg-blue-600/20"
            />
            <div
              aria-hidden="true"
              className="hs-studio-ambient -bottom-24 -right-24 bg-violet-600/20"
              style={{ animationDelay: '-4s' }}
            />
            <svg
              aria-hidden="true"
              className="hs-studio-circuits"
              viewBox="0 0 1200 800"
              preserveAspectRatio="none"
            >
              <g className="hs-circuit-track">
                <path d="M0 80H240L340 180H780L860 80H1200" />
                <path d="M0 180H160L280 300H720L840 420H1200" />
                <path d="M0 600H280L380 500H800L920 620H1200" />
                <path d="M200 0V180L360 340V800" />
                <path d="M1000 0V200L880 320V800" />
                <path d="M0 720H600L700 620H1200" />
                <path d="M600 0V140L680 220H1200" />
              </g>
              <g className="hs-circuit-signal">
                <path d="M0 80H240L340 180H780L860 80H1200" />
                <path
                  d="M0 180H160L280 300H720L840 420H1200"
                  style={{ animationDelay: '-2s' }}
                />
                <path
                  d="M0 600H280L380 500H800L920 620H1200"
                  style={{ animationDelay: '-4s' }}
                />
                <path
                  d="M1000 0V200L880 320V800"
                  style={{ animationDelay: '-1s' }}
                />
                <path
                  d="M0 720H600L700 620H1200"
                  style={{ animationDelay: '-3s' }}
                />
              </g>
              <g fill="#67e8f9" opacity="0.65">
                <circle cx="340" cy="180" r="3" />
                <circle cx="780" cy="180" r="3" />
                <circle cx="280" cy="300" r="3" />
                <circle cx="800" cy="500" r="3" />
                <circle cx="880" cy="320" r="3" />
                <circle cx="600" cy="720" r="3" />
              </g>
            </svg>
            <div
              aria-hidden="true"
              className="hs-studio-code"
            >
              {`const developer = {
  name: "Rahul Bhadekar",
  role: "Full Stack Developer",
  stack: ["Java", "Python", "React"],
  passion: "Technology",
  mission: "Build & Innovate"
};
async function buildFuture() {
  await learn();
  await create();
  return innovation;
}
class HireSmart {
  constructor() {
    this.intelligence = true;
    this.technology = "Full Stack";
  }
}
export default developer;`}
            </div>
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-indigo-600" />
            <div className="grid items-center gap-12 lg:grid-cols-[340px_1fr]">
              {/* Animated Profile Photo */}
              <div className="relative flex flex-col items-center justify-center">
                <div className="hs-developer-float relative flex h-60 w-60 items-center justify-center sm:h-72 sm:w-72">
                  <div className="absolute inset-0 rounded-full bg-violet-400/30 blur-2xl" />
                  <div
                    aria-hidden="true"
                    className="hs-developer-spin absolute inset-0 rounded-full"
                    style={{
                      background:
                        'conic-gradient(from 0deg, #7c3aed, #ec4899, #6366f1, #06b6d4, #7c3aed)',
                    }}
                  />
                  <div className="absolute inset-[5px] rounded-full bg-white" />
                  <img
                    src="/Rahul.png"
                    alt="Rahul Bhadekar"
                    width="288"
                    height="288"
                    loading="lazy"
                    decoding="async"
                    className="relative h-[91%] w-[91%] rounded-full object-cover object-center shadow-xl"
                  />
                  {/* Floating Code Icon */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-3 top-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-100 bg-white text-violet-600 shadow-xl"
                  >
                    <Code2 size={27} />
                  </div>
                  {/* Floating Database Icon */}
                  <div
                    aria-hidden="true"
                    className="absolute -right-3 top-16 flex h-14 w-14 items-center justify-center rounded-2xl border border-indigo-100 bg-white text-indigo-600 shadow-xl"
                  >
                    <Database size={26} />
                  </div>
                  {/* Floating AI Icon */}
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-2 right-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-purple-100 bg-white text-purple-600 shadow-xl"
                  >
                    <BrainCircuit size={27} />
                  </div>
                </div>
                <div className="mt-10 inline-flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-5 py-2 text-xs font-bold uppercase tracking-wider text-violet-700">
                  <Code2 size={16} />
                  Independent Developer
                </div>
              </div>
              {/* Developer Information */}
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-2 text-xs font-bold uppercase tracking-widest text-violet-700">
                  <Sparkles size={15} />
                  Developer & Creator
                </div>
                <h3 className="mt-5 bg-gradient-to-r from-violet-700 via-purple-600 to-indigo-700 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
                  Rahul Bhadekar
                </h3>
                <div className="mt-4 text-lg font-bold text-violet-600 sm:text-xl">
                  <span className="hs-developer-typing">
                    Full Stack Developer
                  </span>
                </div>
                <p className="mt-6 text-base leading-8 text-slate-600">
                  I am a passionate Full Stack Developer who enjoys
                  building intelligent, scalable and user-friendly
                  web applications. I believe in combining clean
                  code, thoughtful design and modern technology
                  to solve real-world problems.
                </p>
                <p className="mt-4 text-base leading-8 text-slate-600">
                  HireSmart is an independent project that brings
                  together full-stack development, resume intelligence,
                  skill-based matching and recruitment technology
                  into one unified platform.
                </p>
                {/* Technology Badges */}
                <div className="mt-7 flex flex-wrap justify-center gap-2 lg:justify-start">
                  {[
                    'Java',
                    'Python',
                    'Django',
                    'React',
                    'PostgreSQL',
                    'REST APIs',
                    'Git & GitHub',
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-violet-100 bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-700 transition duration-300 motion-safe:hover:-translate-y-1 hover:bg-violet-600 hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                {/* Social Profile Links */}
                <div className="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start">
                  {/* LinkedIn */}
                  <a
                    href="https://linkedin.com/in/rahul-bhadekar"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit Rahul Bhadekar's LinkedIn profile (opens in a new tab)"
                    className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A66C2] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="20"
                      height="20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.047c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.266 2.37 4.266 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.454C23.204 24 24 23.227 24 22.271V1.729C24 .774 23.204 0 22.225 0z" />
                    </svg>
                    LinkedIn
                    <ArrowRight
                      size={15}
                      className="transition-transform motion-safe:group-hover:translate-x-1"
                    />
                  </a>
                  {/* GitHub */}
                  <a
                    href="https://github.com/rahulbhadekar"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit Rahul Bhadekar's GitHub profile (opens in a new tab)"
                    className="group inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-slate-300 transition duration-300 motion-safe:hover:-translate-y-1 hover:bg-slate-800 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="21"
                      height="21"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M12 .297a12 12 0 0 0-3.792 23.386c.6.111.82-.261.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.418-1.305.762-1.605-2.665-.303-5.467-1.334-5.467-5.931 0-1.31.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23a11.5 11.5 0 0 1 6.002 0c2.292-1.552 3.298-1.23 3.298-1.23.655 1.652.243 2.873.119 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.625-5.479 5.921.43.372.823 1.102.823 2.222v3.294c0 .319.216.694.825.576A12 12 0 0 0 12 .297z" />
                    </svg>
                    GitHub
                    <ArrowRight
                      size={15}
                      className="transition-transform motion-safe:group-hover:translate-x-1"
                    />
                  </a>
                  {/* Personal Portfolio */}
                  <a
                    href="https://rahul-bhadekar-portfolio.netlify.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit Rahul Bhadekar's personal portfolio (opens in a new tab)"
                    className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-200 transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="21"
                      height="21"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M2 12h20" />
                      <ellipse cx="12" cy="12" rx="4" ry="10" />
                    </svg>
                    Portfolio
                    <ArrowRight
                      size={15}
                      className="transition-transform motion-safe:group-hover:translate-x-1"
                    />
                  </a>
                </div>
              </div>
            </div>
            {/* Developer Quote */}
            <div className="hs-studio-quote mt-12 rounded-2xl p-6 text-center">
              <Code2
                size={26}
                className="mx-auto text-violet-600"
              />
              <p className="mt-3 text-base font-semibold italic leading-7 text-slate-700">
                "Great software begins with curiosity,
                grows through learning, and creates impact
                through innovation."
              </p>
              <p className="mt-3 text-sm font-bold text-violet-600">
                Learn. Build. Innovate.
              </p>
            </div>
          </article>
          <p className="mt-8 text-center text-sm font-medium text-slate-500">
            Designed & Developed by
            <span className="ml-1 font-bold text-violet-600">
              Rahul Bhadekar
            </span>
          </p>
        </div>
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