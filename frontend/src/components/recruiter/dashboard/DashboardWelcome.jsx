
import { Link } from 'react-router-dom'

import {
  ArrowUpRight,
  Building2,
  BriefcaseBusiness,
  PlusCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

export default function DashboardWelcome({
  recruiter,
  company,
}) {

  const recruiterName =
    recruiter?.full_name ||
    recruiter?.username ||
    'Recruiter'

  return (

    <section className="
      relative isolate overflow-hidden
      rounded-2xl bg-gradient-to-br
      from-slate-950 via-indigo-950
      to-violet-800 p-6 text-white
      shadow-lg sm:p-8
    ">

      {/* Decorative Background */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-20 -top-24 -z-10
          h-80 w-80 rounded-full
          bg-violet-500/20 blur-3xl
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-32 right-32 -z-10
          h-72 w-72 rounded-full
          bg-indigo-400/20 blur-3xl
        "
      />

      <div className="
        flex flex-col gap-8
        lg:flex-row lg:items-center
        lg:justify-between
      ">

        <div className="min-w-0">

          <div className="
            mb-4 inline-flex items-center
            gap-2 rounded-full border
            border-white/15 bg-white/10
            px-3 py-1.5 text-xs
            font-semibold text-indigo-100
          ">

            <Sparkles size={14} />

            RECRUITER WORKSPACE

          </div>

          <h2 className="
            break-words text-2xl
            font-bold tracking-tight
            sm:text-3xl lg:text-4xl
          ">

            Welcome, {recruiterName}!

          </h2>

          <p className="
            mt-3 max-w-xl text-sm
            leading-relaxed text-indigo-200
            sm:text-base
          ">

            Discover exceptional talent,
            manage your recruitment pipeline,
            and build stronger teams with HireSmart.

          </p>

          {/* Recruiter Information */}

          <div className="
            mt-5 flex flex-wrap
            items-center gap-3
          ">

            <span className="
              inline-flex items-center
              gap-2 text-sm text-indigo-100
            ">

              <Building2 size={16} />

              {company?.name || 'No company linked'}

            </span>

            <span className="
              inline-flex items-center
              gap-2 text-sm text-indigo-100
            ">

              <BriefcaseBusiness size={16} />

              {recruiter?.designation || 'Recruiter'}

            </span>

            {recruiter?.is_verified && (

              <span className="
                inline-flex items-center gap-1.5
                rounded-full bg-emerald-400/15
                px-3 py-1 text-xs font-medium
                text-emerald-300
              ">

                <ShieldCheck size={14} />

                Verified Recruiter

              </span>

            )}

          </div>

          {/* Action Buttons */}

          <div className="
            mt-7 flex flex-wrap gap-3
          ">

            <Link
              to="/recruiter/post-job"
              className="
                inline-flex min-h-11 items-center
                justify-center gap-2 rounded-xl
                bg-white px-5 py-3 text-sm
                font-semibold text-indigo-950
                transition hover:bg-indigo-50
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-white
              "
            >

              <PlusCircle size={18} />

              Post a Job

            </Link>

            <Link
              to="/recruiter/applications"
              className="
                inline-flex min-h-11 items-center
                justify-center gap-2 rounded-xl
                border border-white/20 bg-white/10
                px-5 py-3 text-sm font-semibold
                text-white transition
                hover:bg-white/20
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-white
              "
            >

              View Applications

              <ArrowUpRight size={17} />

            </Link>

          </div>

        </div>

        {/* Decorative Illustration */}

        <div
          aria-hidden="true"
          className="
            hidden shrink-0
            items-center justify-center
            lg:flex
          "
        >

          <div className="
            flex h-40 w-40 rotate-6
            items-center justify-center
            rounded-[32px] border
            border-white/20 bg-white/10
            shadow-2xl backdrop-blur-sm
          ">

            <BriefcaseBusiness
              size={76}
              strokeWidth={1.3}
              className="text-indigo-100"
            />

          </div>

        </div>

      </div>

    </section>

  )
}
