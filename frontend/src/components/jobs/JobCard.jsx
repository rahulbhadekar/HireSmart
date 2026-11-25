
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'

import {
  MapPin,
  BriefcaseBusiness,
  Globe,
  Clock,
  Bookmark,
  ArrowUpRight,
  Wallet,
  GraduationCap,
  CheckCircle2,
} from 'lucide-react'

import {
  formatSalary,
  formatExperience,
  formatJobLabel,
  formatPostedDate,
  getCompanyInitials,
} from '@/utils/jobFormatters'


const companyColors = [
  'bg-violet-100 text-violet-700',
  'bg-blue-100 text-blue-700',
  'bg-emerald-100 text-emerald-700',
  'bg-orange-100 text-orange-700',
  'bg-pink-100 text-pink-700',
  'bg-indigo-100 text-indigo-700',
]


const workModeColors = {
  REMOTE: 'bg-emerald-50 text-emerald-700',
  HYBRID: 'bg-blue-50 text-blue-700',
  ONSITE: 'bg-amber-50 text-amber-700',
}


function JobCard({
  job,
  isSaved = false,
  onSave,
  isSaving = false,
}) {
  const reduceMotion = useReducedMotion()

  if (!job) {
    return null
  }


  const companyName =
    job.company_name || 'Company not specified'

  const companyInitials =
    getCompanyInitials(companyName)

  const colorIndex =
    [...companyName].reduce(
      (total, character) =>
        total + character.charCodeAt(0),
      0
    ) % companyColors.length


  const requiredSkills = Array.isArray(job.job_skills)
    ? job.job_skills.filter(
        (item) =>
          item.is_required && item.skill_name
      )
    : []


  const visibleSkills = requiredSkills.slice(0, 4)

  const remainingSkills =
    requiredSkills.length - visibleSkills.length


  const salary = formatSalary(
    job.min_salary,
    job.max_salary
  )

  const experience = formatExperience(
    job.min_experience,
    job.max_experience
  )


  return (
    <motion.article
      whileHover={
        reduceMotion
          ? undefined
          : { y: -6 }
      }
      transition={{
        duration: reduceMotion ? 0 : 0.25,
        ease: 'easeOut',
      }}
      className="
        group relative flex h-full min-w-0
        flex-col overflow-hidden
        rounded-2xl border border-slate-200
        bg-white p-5
        transition-[border-color,box-shadow]
        duration-300
        hover:border-violet-300
        hover:shadow-xl
        hover:shadow-violet-100/70
        sm:p-6
      "
    >

      {/* Decorative Top Gradient */}
      <div
        aria-hidden="true"
        className="
          absolute inset-x-0 top-0 h-0.75
          bg-linear-to-r
          from-violet-500 via-purple-500
          to-indigo-500 opacity-0
          transition-opacity duration-300
          group-hover:opacity-100
        "
      />


      {/* Job Header */}
      <div className="flex items-start gap-3">

        {/* Company Initials */}
        <div
          className={`
            flex h-13 w-13 shrink-0
            items-center justify-center
            rounded-2xl text-lg font-bold
            ${companyColors[colorIndex]}
          `}
        >

          {companyInitials}

        </div>


        {/* Job Title and Company */}
        <div className="min-w-0 flex-1">

          <Link
            to={`/jobs/${job.id}`}
            className="
              line-clamp-2 text-base font-bold
              leading-snug text-slate-900
              transition-colors
              hover:text-violet-700
              focus-visible:outline-2
              focus-visible:outline-violet-600
              sm:text-lg
            "
          >

            {job.title}

          </Link>

          <p className="mt-1.5 break-words text-sm text-slate-500">

            {companyName}

          </p>

        </div>


        {/* Save Job Button */}
        {typeof onSave === 'function' && (

          <motion.button
            type="button"
            whileTap={
              reduceMotion
                ? undefined
                : { scale: 0.9 }
            }
            onClick={() => onSave(job.id)}
            disabled={isSaving}
            aria-label={
              isSaved
                ? `Remove ${job.title} from saved jobs`
                : `Save ${job.title}`
            }
            aria-pressed={isSaved}
            className={`
              shrink-0 rounded-xl border p-2.5
              transition-colors
              disabled:cursor-not-allowed
              disabled:opacity-50
              focus-visible:outline-2
              focus-visible:outline-violet-600
              ${
                isSaved
                  ? 'border-violet-200 bg-violet-50 text-violet-600'
                  : 'border-slate-200 text-slate-400 hover:bg-violet-50 hover:text-violet-600'
              }
            `}
          >

            <Bookmark
              size={19}
              fill={isSaved ? 'currentColor' : 'none'}
            />

          </motion.button>

        )}

      </div>


      {/* Location */}
      <div className="mt-4 flex items-start gap-2">

        <MapPin
          size={16}
          className="mt-0.5 shrink-0 text-slate-400"
        />

        <span className="text-sm text-slate-500">

          {job.location || 'Location not specified'}

        </span>

      </div>


      {/* Job Type and Work Mode */}
      <div className="mt-4 flex flex-wrap gap-2">

        <span
          className="
            inline-flex items-center gap-1.5
            rounded-lg bg-violet-50
            px-2.5 py-1.5 text-[11px]
            font-semibold text-violet-700
          "
        >

          <BriefcaseBusiness size={13} />

          {formatJobLabel(job.job_type)}

        </span>


        <span
          className={`
            inline-flex items-center gap-1.5
            rounded-lg px-2.5 py-1.5
            text-[11px] font-semibold
            ${
              workModeColors[job.work_mode] ||
              'bg-slate-100 text-slate-600'
            }
          `}
        >

          <Globe size={13} />

          {formatJobLabel(job.work_mode)}

        </span>

      </div>


      {/* Salary and Experience */}
      <div className="mt-5 grid grid-cols-2 gap-3">

        <div className="min-w-0 rounded-xl bg-emerald-50/70 p-3">

          <div className="flex items-center gap-1.5">

            <Wallet
              size={14}
              className="shrink-0 text-emerald-600"
            />

            <span className="text-[11px] font-medium text-slate-500">

              Annual Salary

            </span>

          </div>

          <p className="mt-2 break-words text-sm font-bold text-emerald-700">

            {salary}

          </p>

        </div>


        <div className="min-w-0 rounded-xl bg-slate-50 p-3">

          <div className="flex items-center gap-1.5">

            <GraduationCap
              size={15}
              className="shrink-0 text-slate-500"
            />

            <span className="text-[11px] font-medium text-slate-500">

              Experience

            </span>

          </div>

          <p className="mt-2 break-words text-sm font-bold text-slate-700">

            {experience}

          </p>

        </div>

      </div>


      {/* Job Description */}
      <p className="mt-5 line-clamp-3 text-sm leading-relaxed text-slate-500">

        {job.description || 'View job details to learn more about this opportunity.'}

      </p>


      {/* Required Skills */}
      {visibleSkills.length > 0 && (

        <div className="mt-5">

          <div className="flex items-center gap-2">

            <CheckCircle2
              size={15}
              className="text-violet-500"
            />

            <h3 className="text-xs font-semibold text-slate-600">

              Required Skills

            </h3>

          </div>


          <div className="mt-3 flex flex-wrap gap-2">

            {visibleSkills.map((skill) => (

              <span
                key={skill.id}
                className="
                  max-w-full break-words
                  rounded-lg border border-violet-100
                  bg-violet-50 px-2.5 py-1.5
                  text-xs font-medium text-violet-700
                "
              >

                {skill.skill_name}

              </span>

            ))}


            {remainingSkills > 0 && (

              <span
                className="
                  rounded-lg bg-slate-100
                  px-2.5 py-1.5 text-xs
                  font-medium text-slate-600
                "
              >

                +{remainingSkills} more

              </span>

            )}

          </div>

        </div>

      )}


      {/* Equal Card Height Spacer */}
      <div className="flex-1" />


      {/* Card Footer */}
      <div className="mt-6 border-t border-slate-100 pt-4">

        <div className="flex flex-wrap items-center justify-between gap-3">

          <div className="flex items-center gap-1.5">

            <Clock
              size={14}
              className="shrink-0 text-slate-400"
            />

            <span className="text-[11px] text-slate-500">

              {formatPostedDate(job.created_at)}

            </span>

          </div>


          <Link
            to={`/jobs/${job.id}`}
            className="
              group/button inline-flex items-center
              justify-center gap-2
              rounded-xl bg-violet-600
              px-4 py-2.5 text-xs
              font-semibold text-white
              transition-colors duration-200
              hover:bg-violet-700
              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-violet-600
            "
          >

            View Details

            <ArrowUpRight
              size={15}
              className="
                transition-transform
                motion-safe:group-hover/button:-translate-y-0.5
                motion-safe:group-hover/button:translate-x-0.5
              "
            />

          </Link>

        </div>

      </div>

    </motion.article>
  )
}

export default JobCard
