
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'motion/react'

import {
  CheckCircle2,
  CircleAlert,
  BriefcaseBusiness,
  Lightbulb,
  FileText,
  ShieldCheck,
  Info,
} from 'lucide-react'

import {
  intelligenceFeatures,
  DEFAULT_INTELLIGENCE_FEATURE,
} from './intelligenceFeatures'

import {
  resumeAnalysisDemo,
  jobMatchDemo,
  skillGapDemo,
  recommendationsDemo,
  resumeImprovementDemo,
} from './intelligenceDemoData'


// Reusable Animated Progress Bar
function AnimatedProgressBar({
  value,
  color = '#7c3aed',
  label,
}) {
  const reduceMotion = useReducedMotion()

  const safeValue = Math.min(
    100,
    Math.max(0, value)
  )

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={safeValue}
      className="
        h-2 overflow-hidden
        rounded-full bg-slate-100
      "
    >

      <motion.div
        initial={
          reduceMotion
            ? false
            : { width: 0 }
        }

        animate={{
          width: `${safeValue}%`,
        }}

        transition={{
          duration: reduceMotion ? 0 : 0.85,
          ease: 'easeOut',
        }}

        style={{
          backgroundColor: color,
        }}

        className="h-full rounded-full"
      />

    </div>
  )
}


// Reusable Animated Circular Score
function AnimatedScoreRing({
  score,
  color = '#2563eb',
  label = 'Skill Match',
}) {
  const reduceMotion = useReducedMotion()

  const safeScore = Math.min(
    100,
    Math.max(0, score)
  )

  return (
    <div
      role="img"
      aria-label={`${label}: ${safeScore}%`}
      className="relative mx-auto h-40 w-40 sm:h-44 sm:w-44"
    >

      <svg
        viewBox="0 0 160 160"
        className="h-full w-full -rotate-90"
        aria-hidden="true"
      >

        {/* Background Circle */}
        <circle
          cx="80"
          cy="80"
          r="66"
          stroke="#e2e8f0"
          strokeWidth="11"
          fill="none"
        />


        {/* Animated Score Circle */}
        <motion.circle
          cx="80"
          cy="80"
          r="66"
          stroke={color}
          strokeWidth="11"
          strokeLinecap="round"
          fill="none"

          initial={
            reduceMotion
              ? false
              : { pathLength: 0 }
          }

          animate={{
            pathLength: safeScore / 100,
          }}

          transition={{
            duration: reduceMotion ? 0 : 1.1,
            ease: 'easeOut',
          }}
        />

      </svg>


      {/* Score Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">

        <motion.span
          initial={
            reduceMotion
              ? false
              : { opacity: 0, scale: 0.85 }
          }

          animate={{
            opacity: 1,
            scale: 1,
          }}

          transition={{
            duration: reduceMotion ? 0 : 0.5,
          }}

          style={{ color }}

          className="text-4xl font-bold tracking-tight sm:text-5xl"
        >
          {safeScore}%
        </motion.span>

        <span className="mt-1 text-xs font-medium text-slate-500">
          {label}
        </span>

      </div>

    </div>
  )
}


// Reusable Animated Skill Badges
function SkillBadges({
  skills,
  variant = 'success',
}) {
  const reduceMotion = useReducedMotion()

  const isSuccess = variant === 'success'

  const StatusIcon = isSuccess
    ? CheckCircle2
    : CircleAlert

  return (
    <div className="flex flex-wrap gap-2">

      {skills.map((skill, index) => (

        <motion.span
          key={skill}

          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 6 }
          }

          animate={{
            opacity: 1,
            y: 0,
          }}

          transition={{
            duration: reduceMotion ? 0 : 0.3,
            delay: reduceMotion
              ? 0
              : Math.min(index * 0.07, 0.35),
          }}

          className={`
            inline-flex items-center gap-1.5
            rounded-lg px-2.5 py-1.5
            text-xs font-medium

            ${
              isSuccess
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-orange-50 text-orange-700'
            }
          `}
        >

          <StatusIcon
            size={13}
            aria-hidden="true"
          />

          {skill}

        </motion.span>

      ))}

    </div>
  )
}


// Reusable Report Panel
function ReportPanel({
  title,
  children,
}) {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-4">

      <h4 className="mb-3 text-sm font-semibold text-slate-800">
        {title}
      </h4>

      {children}

    </div>
  )
}


// Report 1: Resume Analysis
function ResumeAnalysisReport() {
  const {
    skills,
    sections,
  } = resumeAnalysisDemo

  return (
    <div className="space-y-4">

      {/* Success Message */}
      <div className="flex items-start gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-4">

        <CheckCircle2
          size={23}
          className="mt-0.5 shrink-0 text-emerald-600"
          aria-hidden="true"
        />

        <div>

          <h4 className="text-sm font-semibold text-emerald-800">
            Resume analysis complete
          </h4>

          <p className="mt-1 text-xs leading-relaxed text-emerald-700">
            Technical skills and resume structure identified.
          </p>

        </div>

      </div>


      {/* Analysis Statistics */}
      <div className="grid grid-cols-2 gap-3">

        <div className="rounded-xl bg-violet-50 p-4">

          <p className="text-xs font-medium text-slate-500">
            Detected skills
          </p>

          <p className="mt-2 text-3xl font-bold text-violet-600">
            {skills.length}
          </p>

        </div>

        <div className="rounded-xl bg-blue-50 p-4">

          <p className="text-xs font-medium text-slate-500">
            Resume sections
          </p>

          <p className="mt-2 text-3xl font-bold text-blue-600">
            {sections.length}
          </p>

        </div>

      </div>


      <ReportPanel title="Detected technical skills">

        <SkillBadges skills={skills} />

      </ReportPanel>


      <ReportPanel title="Identified resume sections">

        <div className="grid grid-cols-2 gap-3">

          {sections.map((section) => (

            <div
              key={section}
              className="flex items-center gap-2 text-xs font-medium text-slate-600 sm:text-sm"
            >

              <CheckCircle2
                size={16}
                className="shrink-0 text-emerald-500"
                aria-hidden="true"
              />

              {section}

            </div>

          ))}

        </div>

      </ReportPanel>

    </div>
  )
}


// Report 2: Job Match Analysis
function JobMatchReport() {
  const {
    jobTitle,
    score,
    category,
    matchedSkills,
    missingSkills,
  } = jobMatchDemo

  return (
    <div className="space-y-4">

      <div className="text-center">

        <p className="text-xs font-medium text-slate-500">
          Sample job role
        </p>

        <h4 className="mt-1 text-sm font-bold text-slate-800">
          {jobTitle}
        </h4>

      </div>


      <AnimatedScoreRing
        score={score}
        color="#2563eb"
      />


      <div className="text-center">

        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">

          <CheckCircle2 size={14} aria-hidden="true" />

          {category}

        </span>

      </div>


      <ReportPanel title="Matching skills">

        <SkillBadges skills={matchedSkills} />

      </ReportPanel>


      <ReportPanel title="Missing skills">

        <SkillBadges
          skills={missingSkills}
          variant="warning"
        />

      </ReportPanel>

    </div>
  )
}


// Priority Color Configuration
const priorityStyles = {
  High: {
    color: '#ea580c',
    badge: 'bg-orange-100 text-orange-700',
  },

  Medium: {
    color: '#d97706',
    badge: 'bg-amber-100 text-amber-700',
  },

  Low: {
    color: '#64748b',
    badge: 'bg-slate-200 text-slate-600',
  },
}


// Report 3: Skill Gap Detection
function SkillGapReport() {
  const {
    totalJobs,
    skills,
  } = skillGapDemo

  return (
    <div className="space-y-4">

      <div>

        <h4 className="text-base font-bold text-slate-900">
          Your learning priorities
        </h4>

        <p className="mt-1 text-xs leading-relaxed text-slate-500">
          Identify skills that frequently appear in relevant jobs.
        </p>

      </div>


      {skills.map((skill) => {

        const style = priorityStyles[skill.priority]

        const frequency =
          (skill.jobCount / totalJobs) * 100

        return (

          <div
            key={skill.name}
            className="space-y-3 rounded-xl border border-slate-100 bg-slate-50/80 p-4"
          >

            <div className="flex items-center justify-between gap-3">

              <h4 className="text-sm font-semibold text-slate-800">
                {skill.name}
              </h4>

              <span
                className={`
                  rounded-md px-2 py-1
                  text-xs font-medium
                  ${style.badge}
                `}
              >
                {skill.priority} priority
              </span>

            </div>


            <AnimatedProgressBar
              value={frequency}
              color={style.color}
              label={`${skill.name} job frequency`}
            />


            <p className="text-xs text-slate-500">

              Required in {skill.jobCount} of {totalJobs} sample jobs

            </p>

          </div>

        )
      })}


      <div className="flex items-start gap-2 rounded-xl bg-orange-50 p-3">

        <Lightbulb
          size={18}
          className="shrink-0 text-orange-600"
          aria-hidden="true"
        />

        <p className="text-xs leading-relaxed text-orange-800">

          Start with high-priority skills to strengthen your professional profile.

        </p>

      </div>

    </div>
  )
}


// Report 4: Job Recommendations
function RecommendationsReport() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="space-y-4">

      <div>

        <h4 className="text-base font-bold text-slate-900">
          Recommended opportunities
        </h4>

        <p className="mt-1 text-xs leading-relaxed text-slate-500">
          Sample roles ranked by technical skill compatibility.
        </p>

      </div>


      {recommendationsDemo.map((job, index) => (

        <motion.div
          key={job.id}

          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 10 }
          }

          animate={{
            opacity: 1,
            y: 0,
          }}

          transition={{
            duration: reduceMotion ? 0 : 0.35,
            delay: reduceMotion ? 0 : index * 0.1,
          }}

          className="space-y-3 rounded-xl border border-slate-200 bg-white p-4"
        >

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">

              <BriefcaseBusiness
                size={21}
                aria-hidden="true"
              />

            </div>


            <div className="min-w-0 flex-1">

              <h4 className="text-sm font-semibold text-slate-800">
                {job.title}
              </h4>

              <p className="mt-1 text-xs text-slate-500">
                Illustrative role
              </p>

            </div>


            <div className="shrink-0 text-right">

              <p className="text-lg font-bold text-emerald-600">
                {job.matchScore}%
              </p>

              <p className="text-xs text-slate-400">
                Skill match
              </p>

            </div>

          </div>


          <AnimatedProgressBar
            value={job.matchScore}
            color="#059669"
            label={`${job.title} skill match`}
          />

        </motion.div>

      ))}


      <p className="text-xs leading-relaxed text-slate-500">
        Actual recommendations depend on your analyzed resume and available jobs.
      </p>

    </div>
  )
}


// Report 5: Resume Improvements
function ResumeImprovementsReport() {
  const reduceMotion = useReducedMotion()

  const {
    qualityScore,
    category,
    suggestions,
  } = resumeImprovementDemo

  return (
    <div className="space-y-4">

      {/* Resume Quality Score */}
      <div className="space-y-3 rounded-xl border border-pink-100 bg-pink-50/80 p-4">

        <div className="flex items-center gap-2">

          <FileText
            size={17}
            className="text-pink-600"
            aria-hidden="true"
          />

          <p className="text-sm font-semibold text-slate-700">
            Resume quality score
          </p>

        </div>


        <div className="flex items-center justify-between gap-2">

          <p>

            <span className="text-4xl font-bold text-pink-600">
              {qualityScore}
            </span>

            <span className="ml-1 text-sm text-slate-500">
              / 100
            </span>

          </p>


          <span className="rounded-lg bg-pink-100 px-3 py-1.5 text-xs font-semibold text-pink-700">

            {category}

          </span>

        </div>


        <AnimatedProgressBar
          value={qualityScore}
          color="#db2777"
          label="Sample resume quality score"
        />

      </div>


      <h4 className="text-sm font-bold text-slate-800">
        Recommended improvements
      </h4>


      {suggestions.map((suggestion, index) => (

        <motion.div
          key={suggestion.id}

          initial={
            reduceMotion
              ? false
              : { opacity: 0, x: 8 }
          }

          animate={{
            opacity: 1,
            x: 0,
          }}

          transition={{
            duration: reduceMotion ? 0 : 0.3,
            delay: reduceMotion ? 0 : index * 0.09,
          }}

          className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-4"
        >

          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-pink-100 text-pink-600">

            <Lightbulb
              size={19}
              aria-hidden="true"
            />

          </div>


          <div className="min-w-0">

            <h4 className="text-sm font-semibold text-slate-800">
              {suggestion.title}
            </h4>

            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              {suggestion.description}
            </p>

          </div>

        </motion.div>

      ))}

    </div>
  )
}


// Feature ID to Report Component Mapping
const reportComponents = {
  'resume-analysis': ResumeAnalysisReport,

  'job-match': JobMatchReport,

  'skill-gap': SkillGapReport,

  recommendations: RecommendationsReport,

  improvements: ResumeImprovementsReport,
}


// Main Intelligence Preview Component
function IntelligencePreview({
  activeFeature = DEFAULT_INTELLIGENCE_FEATURE,
}) {
  const reduceMotion = useReducedMotion()


  const selectedFeature =
    intelligenceFeatures.find(
      (feature) => feature.id === activeFeature
    ) ?? intelligenceFeatures[0]


  const FeatureIcon = selectedFeature.icon

  const ActiveReport =
    reportComponents[selectedFeature.id]


  return (
    <div
      id="intelligence-preview"
      role="region"
      aria-label="Resume intelligence sample report"

      className="
        relative isolate overflow-hidden
        rounded-3xl border border-violet-100
        bg-white
        shadow-[0_20px_60px_-20px_rgba(109,40,217,0.18)]
      "
    >

      {/* Dynamic Top Accent */}
      <motion.div

        initial={false}

        animate={{
          backgroundColor:
            selectedFeature.accentColor,
        }}

        transition={{
          duration: reduceMotion ? 0 : 0.3,
        }}

        className="h-1.5"

        aria-hidden="true"
      />


      {/* Report Header */}
      <div className="border-b border-slate-100 p-4 sm:p-6">

        <div className="flex items-start justify-between gap-3">

          <div className="flex min-w-0 items-center gap-3">

            <div
              className={`
                flex h-11 w-11 shrink-0
                items-center justify-center
                rounded-xl
                ${selectedFeature.iconClassName}
              `}
            >

              <FeatureIcon
                size={23}
                aria-hidden="true"
              />

            </div>


            <div className="min-w-0">

              <h3 className="text-sm font-bold text-slate-900 sm:text-base">

                Resume Intelligence Report

              </h3>

              <p
                role="status"
                className="mt-1 text-xs text-slate-500"
              >

                {selectedFeature.title}

              </p>

            </div>

          </div>


          <span className="shrink-0 rounded-md border border-violet-200 bg-violet-50 px-2 py-1 text-[10px] font-semibold text-violet-700">

            SAMPLE DEMO

          </span>

        </div>

      </div>


      {/* Animated Report Content */}
      <div className="min-h-115 p-4 sm:p-6">

        <AnimatePresence
          mode={reduceMotion ? 'sync' : 'wait'}
          initial={false}
        >

          <motion.div

            key={selectedFeature.id}

            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 10 }
            }

            animate={{
              opacity: 1,
              y: 0,
            }}

            exit={{
              opacity: 0,
              y: reduceMotion ? 0 : -8,
            }}

            transition={{
              duration: reduceMotion ? 0 : 0.25,
              ease: 'easeOut',
            }}
          >

            <ActiveReport />

          </motion.div>

        </AnimatePresence>

      </div>


      {/* Demo Disclaimer */}
      <div className="border-t border-slate-100 bg-slate-50/80 px-4 py-4 sm:px-6">

        <div className="flex items-start gap-2">

          <ShieldCheck
            size={17}
            className="shrink-0 text-emerald-600"
            aria-hidden="true"
          />

          <p className="text-xs leading-relaxed text-slate-600">

            Illustrative results.
            No personal resume processed.

          </p>

        </div>


        <div className="mt-2 flex items-start gap-2">

          <Info
            size={16}
            className="shrink-0 text-slate-400"
            aria-hidden="true"
          />

          <p className="text-[11px] leading-relaxed text-slate-500">

            Skill match and quality scores are
            rule-based estimates, not hiring probabilities
            or certified ATS scores.

          </p>

        </div>

      </div>

    </div>
  )
}


export default IntelligencePreview
