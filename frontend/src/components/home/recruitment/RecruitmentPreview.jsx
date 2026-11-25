
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'motion/react'

import {
  MapPin,
  Globe,
  BriefcaseBusiness,
  Wallet,
  GraduationCap,
  Building2,
  UsersRound,
  UserRound,
  FileText,
  FileCheck2,
  ShieldCheck,
  Info,
  CheckCircle2,
  ClipboardList,
} from 'lucide-react'

import {
  recruitmentFeatures,
  DEFAULT_RECRUITMENT_FEATURE,
} from './recruitmentFeatures'

import {
  jobPostingDemo,
  applicationManagementDemo,
  companyProfileDemo,
  candidateEvaluationDemo,
} from './recruitmentDemoData'


// Reusable Preview Information Panel
function PreviewPanel({
  children,
  className = '',
}) {
  return (
    <div
      className={`
        rounded-2xl border border-slate-200
        bg-white p-4
        ${className}
      `}
    >
      {children}
    </div>
  )
}


// Reusable Animated Progress Bar
function AnimatedProgressBar({
  value,
  color,
  label,
}) {
  const reduceMotion = useReducedMotion()

  const safeValue =
    Number.isFinite(value)
      ? Math.min(100, Math.max(0, value))
      : 0

  return (
    <div

      role="progressbar"

      aria-label={label}

      aria-valuemin={0}

      aria-valuemax={100}

      aria-valuenow={
        Number(safeValue.toFixed(1))
      }

      className="
        h-2.5 overflow-hidden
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


// Reusable Animated Tags
function AnimatedTags({
  items,
  className = '',
  showCheck = false,
}) {
  const reduceMotion = useReducedMotion()

  return (
    <div className="flex flex-wrap gap-2">

      {items.map((item, index) => (

        <motion.span

          key={item}

          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 8,
                }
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

            ease: 'easeOut',
          }}

          className={`
            inline-flex items-center gap-1.5
            rounded-lg border px-3 py-2
            text-xs font-medium
            ${className}
          `}
        >

          {showCheck && (

            <CheckCircle2
              size={14}
              aria-hidden="true"
            />

          )}

          {item}

        </motion.span>

      ))}

    </div>
  )
}


// 1. Smart Job Posting Preview
function JobPostingPreview() {
  const demo = jobPostingDemo

  return (
    <div className="space-y-5">

      <div>

        <span className="
          text-xs font-bold tracking-wider
          text-violet-600
        ">
          JOB LISTING PREVIEW
        </span>

        <h4 className="
          mt-2 text-xl font-bold
          text-slate-900 sm:text-2xl
        ">
          {demo.title}
        </h4>

        <div className="
          mt-3 flex items-center gap-2
          text-sm text-slate-500
        ">

          <MapPin
            size={17}
            aria-hidden="true"
          />

          {demo.location}

        </div>


        <div className="mt-4 flex flex-wrap gap-2">

          <span className="
            inline-flex items-center gap-1.5
            rounded-full bg-slate-100
            px-3 py-1.5 text-xs
            font-medium text-slate-600
          ">

            <BriefcaseBusiness
              size={14}
              aria-hidden="true"
            />

            {demo.jobType}

          </span>


          <span className="
            inline-flex items-center gap-1.5
            rounded-full bg-emerald-50
            px-3 py-1.5 text-xs
            font-medium text-emerald-700
          ">

            <Globe
              size={14}
              aria-hidden="true"
            />

            {demo.workMode}

          </span>

        </div>

      </div>


      {/* Salary and Experience */}
      <div className="grid grid-cols-2 gap-3">

        <div className="
          rounded-2xl border border-violet-100
          bg-violet-50 p-3 sm:p-4
        ">

          <Wallet
            size={21}
            className="text-violet-600"
            aria-hidden="true"
          />

          <p className="
            mt-3 text-xs font-medium
            text-slate-500
          ">
            Salary Range
          </p>

          <p className="
            mt-1 text-base font-bold
            text-violet-700 sm:text-xl
          ">
            {demo.salary}
          </p>

        </div>


        <div className="
          rounded-2xl border border-blue-100
          bg-blue-50 p-3 sm:p-4
        ">

          <GraduationCap
            size={21}
            className="text-blue-600"
            aria-hidden="true"
          />

          <p className="
            mt-3 text-xs font-medium
            text-slate-500
          ">
            Experience
          </p>

          <p className="
            mt-1 text-base font-bold
            text-blue-700 sm:text-xl
          ">
            {demo.experience}
          </p>

        </div>

      </div>


      {/* Job Description */}
      <PreviewPanel>

        <h5 className="
          text-sm font-semibold text-slate-900
        ">
          Job Description
        </h5>

        <p className="
          mt-2 text-sm leading-relaxed
          text-slate-500
        ">
          {demo.description}
        </p>

      </PreviewPanel>


      {/* Required Skills */}
      <div>

        <h5 className="
          mb-3 text-sm font-semibold
          text-slate-900
        ">
          Required Technical Skills
        </h5>

        <AnimatedTags

          items={demo.requiredSkills}

          className="
            border-violet-100
            bg-violet-50 text-violet-700
          "

        />

      </div>


      <div className="
        flex items-center gap-3
        rounded-xl border border-violet-100
        bg-violet-50 p-3
      ">

        <FileCheck2
          size={20}
          className="shrink-0 text-violet-600"
          aria-hidden="true"
        />

        <p className="
          text-xs font-medium
          text-violet-700 sm:text-sm
        ">
          Structured job listing preview
        </p>

      </div>

    </div>
  )
}


// 2. Application Management Preview
function ApplicationManagementPreview() {
  const demo = applicationManagementDemo

  const reduceMotion = useReducedMotion()

  const totalApplications =
    demo.statuses.reduce(
      (total, status) => total + status.count,
      0
    )

  const shortlisted =
    demo.statuses.find(
      (status) => status.id === 'shortlisted'
    )?.count ?? 0

  return (
    <div className="space-y-5">

      <div>

        <span className="
          text-xs font-bold tracking-wider
          text-blue-600
        ">
          APPLICATION PIPELINE
        </span>

        <h4 className="
          mt-2 text-xl font-bold
          text-slate-900 sm:text-2xl
        ">
          Manage incoming applications
        </h4>

        <p className="
          mt-2 text-sm leading-relaxed
          text-slate-500
        ">
          Organize applications according
          to their current review status.
        </p>

      </div>


      {/* Overview Statistics */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">

        <div className="
          min-w-0 rounded-xl
          bg-violet-50 p-3
        ">

          <p className="
            text-xs text-slate-600
          ">
            Active Jobs
          </p>

          <p className="
            mt-2 text-2xl font-bold
            text-violet-600
          ">
            {demo.activeJobs}
          </p>

        </div>


        <div className="
          min-w-0 rounded-xl
          bg-blue-50 p-3
        ">

          <p className="
            break-words text-xs text-slate-600
          ">
            Applications
          </p>

          <p className="
            mt-2 text-2xl font-bold
            text-blue-600
          ">
            {totalApplications}
          </p>

        </div>


        <div className="
          min-w-0 rounded-xl
          bg-emerald-50 p-3
        ">

          <p className="
            break-words text-xs text-slate-600
          ">
            Shortlisted
          </p>

          <p className="
            mt-2 text-2xl font-bold
            text-emerald-600
          ">
            {shortlisted}
          </p>

        </div>

      </div>


      {/* Animated Pipeline Distribution */}
      <PreviewPanel>

        <h5 className="
          text-sm font-semibold text-slate-900
        ">
          Application Status Distribution
        </h5>

        <motion.div

          initial={
            reduceMotion
              ? false
              : { scaleX: 0 }
          }

          animate={{
            scaleX: 1,
          }}

          transition={{
            duration: reduceMotion ? 0 : 0.8,
            ease: 'easeOut',
          }}

          aria-hidden="true"

          className="
            mt-4 flex h-5 origin-left
            overflow-hidden rounded-full
            bg-slate-100
          "
        >

          {demo.statuses.map((status) => (

            <div

              key={status.id}

              style={{
                width: `${
                  totalApplications > 0
                    ? (status.count /
                       totalApplications) * 100
                    : 0
                }%`,

                backgroundColor: status.color,
              }}

              className="h-full"

            />

          ))}

        </motion.div>


        {/* Individual Status Progress */}
        <div className="mt-6 space-y-5">

          {demo.statuses.map((status) => {

            const percentage =
              totalApplications > 0
                ? (status.count /
                   totalApplications) * 100
                : 0

            return (

              <div key={status.id}>

                <div className="
                  mb-2 flex items-center
                  justify-between gap-2
                ">

                  <div className="
                    flex min-w-0 items-center
                    gap-2
                  ">

                    <span

                      aria-hidden="true"

                      style={{
                        backgroundColor:
                          status.color,
                      }}

                      className="
                        h-2.5 w-2.5 shrink-0
                        rounded-full
                      "

                    />

                    <span className="
                      text-sm font-medium
                      text-slate-700
                    ">
                      {status.label}
                    </span>

                  </div>


                  <div className="
                    flex shrink-0 items-center
                    gap-2
                  ">

                    <span

                      style={{
                        color: status.color,
                      }}

                      className="
                        text-sm font-bold
                        tabular-nums
                      "
                    >
                      {status.count}
                    </span>

                    <span className="
                      text-xs tabular-nums
                      text-slate-500
                    ">
                      {percentage.toFixed(1)}%
                    </span>

                  </div>

                </div>


                <AnimatedProgressBar

                  value={percentage}

                  color={status.color}

                  label={`${status.label} applications percentage`}

                />

              </div>

            )
          })}

        </div>

      </PreviewPanel>


      <div className="
        flex items-start gap-3
        rounded-xl bg-blue-50 p-3
      ">

        <ClipboardList
          size={20}
          className="shrink-0 text-blue-600"
          aria-hidden="true"
        />

        <p className="
          text-xs leading-relaxed
          text-blue-700
        ">
          Track application progress and
          organize recruitment activities
          from one workspace.
        </p>

      </div>

    </div>
  )
}


// 3. Company Profile Preview
function CompanyProfilePreview() {
  const demo = companyProfileDemo

  return (
    <div className="space-y-5">

      <div className="
        overflow-hidden rounded-2xl
        border border-slate-200 bg-white
      ">

        {/* Decorative Company Cover */}
        <div className="
          relative h-28 overflow-hidden
          bg-linear-to-br
          from-emerald-700
          via-emerald-600
          to-teal-400
          sm:h-32
        ">

          <div
            aria-hidden="true"
            className="
              absolute -right-12 -top-20
              h-64 w-64 rounded-full
              border-30 border-white/10
            "
          />

          <div
            aria-hidden="true"
            className="
              absolute -bottom-24 -right-6
              h-56 w-56 rounded-full
              border-20 border-white/10
            "
          />

          <div
            aria-hidden="true"
            className="
              absolute left-8 top-7
              h-20 w-20 rounded-full
              bg-white/10 blur-2xl
            "
          />

        </div>


        {/* Company Information */}
        <div className="relative px-4 pb-5 sm:px-5">

          <div className="
            -mt-8 flex h-18 w-18
            items-center justify-center
            rounded-2xl border-4 border-white
            bg-emerald-50 text-emerald-600
            shadow-sm
          ">

            <Building2
              size={34}
              strokeWidth={1.8}
              aria-hidden="true"
            />

          </div>


          <h4 className="
            mt-4 text-lg font-bold
            leading-snug text-slate-900
            sm:text-xl
          ">
            {demo.name}
          </h4>


          <p className="
            mt-1 text-sm text-slate-500
          ">
            {demo.industry}
          </p>


          <div className="mt-5 space-y-3">

            <div className="
              flex items-center gap-3
              text-sm text-slate-600
            ">

              <MapPin
                size={18}
                className="shrink-0 text-emerald-600"
                aria-hidden="true"
              />

              {demo.location}

            </div>


            <div className="
              flex items-center gap-3
              text-sm text-slate-600
            ">

              <UsersRound
                size={18}
                className="shrink-0 text-emerald-600"
                aria-hidden="true"
              />

              {demo.companySize}

            </div>


            <div className="
              flex items-center gap-3
              text-sm text-slate-600
            ">

              <BriefcaseBusiness
                size={18}
                className="shrink-0 text-emerald-600"
                aria-hidden="true"
              />

              {demo.openPositions} sample open positions

            </div>

          </div>

        </div>

      </div>


      {/* Company Description */}
      <PreviewPanel>

        <h5 className="
          text-sm font-semibold text-slate-900
        ">
          About the Company
        </h5>

        <p className="
          mt-2 text-sm leading-relaxed
          text-slate-500
        ">
          {demo.description}
        </p>

      </PreviewPanel>


      {/* Company Specialties */}
      <div>

        <h5 className="
          mb-3 text-sm font-semibold
          text-slate-900
        ">
          Specialties
        </h5>

        <AnimatedTags

          items={demo.specialties}

          className="
            border-emerald-100
            bg-emerald-50 text-emerald-700
          "

        />

      </div>

    </div>
  )
}


// Candidate Review Item Icons
const reviewItemIcons = {
  application: FileText,
  education: GraduationCap,
  experience: BriefcaseBusiness,
}


// 4. Candidate Evaluation Preview
function CandidateEvaluationPreview() {
  const demo = candidateEvaluationDemo

  const reduceMotion = useReducedMotion()

  return (
    <div className="space-y-5">

      {/* Sample Candidate Overview */}
      <PreviewPanel>

        <div className="
          flex flex-wrap items-center gap-4
        ">

          <div className="
            flex h-16 w-16 shrink-0
            items-center justify-center
            rounded-full bg-orange-100
            text-orange-600
          ">

            <UserRound
              size={30}
              strokeWidth={1.8}
              aria-hidden="true"
            />

          </div>


          <div className="min-w-0 flex-1">

            <h4 className="
              text-lg font-bold text-slate-900
            ">
              {demo.name}
            </h4>

            <p className="
              mt-1 text-sm text-slate-500
            ">
              {demo.headline}
            </p>

            <span className="
              mt-2 inline-flex rounded-full
              bg-amber-50 px-3 py-1
              text-xs font-medium
              text-amber-700
            ">
              {demo.status}
            </span>

          </div>

        </div>

      </PreviewPanel>


      {/* Candidate Skills */}
      <div>

        <h5 className="
          mb-3 text-sm font-semibold
          text-slate-900
        ">
          Technical Skills
        </h5>

        <AnimatedTags

          items={demo.skills}

          showCheck

          className="
            border-emerald-100
            bg-emerald-50 text-emerald-700
          "

        />

      </div>


      {/* Review Information */}
      <div>

        <h5 className="
          mb-3 text-sm font-semibold
          text-slate-900
        ">
          Candidate Review Information
        </h5>

        <div className="space-y-3">

          {demo.reviewItems.map((item, index) => {

            const ItemIcon =
              reviewItemIcons[item.id] ?? FileText

            return (

              <motion.div

                key={item.id}

                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 10,
                      }
                }

                animate={{
                  opacity: 1,
                  y: 0,
                }}

                transition={{
                  duration: reduceMotion ? 0 : 0.35,

                  delay: reduceMotion
                    ? 0
                    : index * 0.08,
                }}

                className="
                  flex items-start gap-3
                  rounded-xl border
                  border-slate-200
                  bg-white p-3
                "
              >

                <div className="
                  flex h-10 w-10 shrink-0
                  items-center justify-center
                  rounded-lg bg-orange-50
                  text-orange-600
                ">

                  <ItemIcon
                    size={20}
                    aria-hidden="true"
                  />

                </div>


                <div className="min-w-0 flex-1">

                  <p className="
                    text-sm font-semibold
                    text-slate-800
                  ">
                    {item.title}
                  </p>

                  <p className="
                    mt-1 text-xs leading-relaxed
                    text-slate-500
                  ">
                    {item.description}
                  </p>

                </div>

              </motion.div>

            )
          })}

        </div>

      </div>


      {/* Responsible Recruitment Notice */}
      <div className="
        flex items-start gap-3
        rounded-xl border border-orange-100
        bg-orange-50 p-3
      ">

        <Info
          size={19}
          className="shrink-0 text-orange-600"
          aria-hidden="true"
        />

        <p className="
          text-xs leading-relaxed
          text-orange-800
        ">
          Candidate information supports
          manual review. Hiring decisions
          remain with the recruiter.
        </p>

      </div>

    </div>
  )
}


// Preview Component Registry
const previewComponents = {
  'job-posting': JobPostingPreview,

  'application-management':
    ApplicationManagementPreview,

  'company-profile': CompanyProfilePreview,

  'candidate-evaluation':
    CandidateEvaluationPreview,
}


// Main Recruitment Workspace Preview
function RecruitmentPreview({
  activeFeature = DEFAULT_RECRUITMENT_FEATURE,
}) {
  const reduceMotion = useReducedMotion()


  const selectedFeature =
    recruitmentFeatures.find(
      (feature) => feature.id === activeFeature
    ) ?? recruitmentFeatures[0]


  const FeatureIcon = selectedFeature.icon


  const ActivePreview =
    previewComponents[selectedFeature.id]
    ?? JobPostingPreview


  return (
    <div

      id="recruitment-preview"

      role="region"

      aria-label="Recruitment workspace sample preview"

      className="
        relative isolate min-w-0
        overflow-hidden rounded-3xl
        border border-violet-100
        bg-white

        shadow-[0_20px_60px_-20px_rgba(109,40,217,0.18)]
      "
    >

      {/* Dynamic Accent Bar */}
      <motion.div

        aria-hidden="true"

        initial={false}

        animate={{
          backgroundColor:
            selectedFeature.accentColor,
        }}

        transition={{
          duration: reduceMotion ? 0 : 0.3,
        }}

        className="h-1.5"

      />


      {/* Workspace Header */}
      <div className="
        flex flex-wrap items-center
        gap-3 border-b border-slate-100
        p-4 sm:p-6
      ">

        <div className={`
          flex h-12 w-12 shrink-0
          items-center justify-center
          rounded-xl sm:h-14 sm:w-14

          ${selectedFeature.iconClassName}
        `}>

          <FeatureIcon
            size={26}
            strokeWidth={1.8}
            aria-hidden="true"
          />

        </div>


        <div className="min-w-0 flex-1">

          <h3 className="
            text-base font-bold
            text-slate-900 sm:text-lg
          ">
            Recruitment Workspace
          </h3>


          <p

            role="status"

            style={{
              color: selectedFeature.accentColor,
            }}

            className="
              mt-1 text-xs font-medium
              sm:text-sm
            "
          >
            {selectedFeature.title}
          </p>

        </div>


        <span className="
          shrink-0 rounded-full
          border border-violet-100
          bg-violet-50 px-3 py-1.5
          text-[10px] font-bold
          tracking-wide text-violet-700
        ">
          SAMPLE DEMO
        </span>

      </div>


      {/* Animated Workspace Content */}
      <div className="min-h-140 p-4 sm:p-6">

        <AnimatePresence

          mode={reduceMotion ? 'sync' : 'wait'}

          initial={false}
        >

          <motion.div

            key={selectedFeature.id}

            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 10,
                  }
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

            <ActivePreview />

          </motion.div>

        </AnimatePresence>

      </div>


      {/* Demo Privacy Notice */}
      <div className="
        border-t border-slate-100
        bg-slate-50/70 p-4 sm:px-6
      ">

        <div className="
          flex items-start gap-2.5
        ">

          <ShieldCheck
            size={20}
            className="
              shrink-0 text-emerald-600
            "
            aria-hidden="true"
          />

          <div>

            <p className="
              text-xs font-semibold
              text-slate-700
            ">
              Illustrative recruitment demo.
            </p>

            <p className="
              mt-1 text-xs leading-relaxed
              text-slate-500
            ">
              All jobs, company details,
              candidate information, and
              application statistics shown
              here are sample data. No private
              recruitment records are accessed.
            </p>

          </div>

        </div>

      </div>

    </div>
  )
}


export default RecruitmentPreview
