
import {
  BriefcaseBusiness,
  Building2,
  MapPin,
  Monitor,
  Clock3,
  Users,
  ChevronDown,
  CalendarDays,
} from 'lucide-react'


// ==========================================
// Format API Values
// ==========================================

function formatLabel(value) {

  if (!value) {
    return 'Not specified'
  }

  return String(value)
    .toLowerCase()
    .replaceAll('_', ' ')
    .replace(/\b\w/g, (letter) =>
      letter.toUpperCase()
    )

}


// ==========================================
// Format Experience Requirements
// ==========================================

function formatExperience(min, max) {

  if (min == null) {
    return 'Not specified'
  }

  if (max == null) {

    return min === 0
      ? 'No minimum requirement'
      : `${min}+ years`

  }

  if (min === 0 && max === 0) {
    return '0 years'
  }

  if (min === max) {
    return `${min} years`
  }

  return `${min}–${max} years`

}


// ==========================================
// Job Information Item
// ==========================================

function JobInfoItem({
  icon: Icon,
  label,
  value,
}) {

  return (

    <div className="rcm-job-info-item">

      <div className="rcm-job-info-icon">
        <Icon size={18} aria-hidden="true" />
      </div>

      <div className="rcm-job-info-content">

        <span>{label}</span>

        <strong>{value}</strong>

      </div>

    </div>

  )

}


// ==========================================
// Job Selection Component
// ==========================================

function JobSelector({

  jobs = [],
  selectedJobId,
  selectedJob,
  onJobChange,
  disabled = false,

}) {

  if (jobs.length === 0) {
    return null
  }

  const jobStatus =
    selectedJob?.status?.toLowerCase() || 'unknown'

  const statusClass = [
    'active',
    'closed',
    'draft',
  ].includes(jobStatus)
    ? jobStatus
    : 'unknown'


  return (

    <section
      className="rcm-job-selector"
      aria-labelledby="rcm-job-selector-heading"
    >

      {/* Component Header */}

      <div className="rcm-job-selector-header">

        <div className="rcm-job-selector-heading">

          <div className="rcm-job-selector-icon">

            <BriefcaseBusiness
              size={24}
              aria-hidden="true"
            />

          </div>

          <div>

            <h2 id="rcm-job-selector-heading">
              Select Job Position
            </h2>

            <p>
              Choose a job to evaluate its applicants
            </p>

          </div>

        </div>

        <span className="rcm-job-count">

          {jobs.length}
          {' '}
          {jobs.length === 1
            ? 'job available'
            : 'jobs available'}

        </span>

      </div>


      {/* Job Dropdown */}

      <div className="rcm-job-select-field">

        <label htmlFor="matching-job">

          JOB POSITION

        </label>

        <div className="rcm-job-select-wrapper">

          <BriefcaseBusiness
            size={20}
            className="rcm-job-select-leading"
            aria-hidden="true"
          />

          <select
            id="matching-job"
            value={selectedJobId ?? ''}
            onChange={(event) =>
              onJobChange(event.target.value)
            }
            disabled={disabled}
          >

            <option value="" disabled>
              Choose a job position
            </option>

            {jobs.map((job) => (

              <option
                key={job.id}
                value={job.id}
              >

                {job.title}
                {' — '}
                {job.company_name || 'Company unavailable'}
                {' ('}
                {formatLabel(job.status)}
                {')'}

              </option>

            ))}

          </select>

          <ChevronDown
            size={18}
            className="rcm-job-select-arrow"
            aria-hidden="true"
          />

        </div>

      </div>


      {/* Selected Job Information */}

      {selectedJob && (

        <div className="rcm-selected-job">

          <div className="rcm-selected-job-header">

            <div>

              <span className="rcm-selected-job-label">
                SELECTED POSITION
              </span>

              <h3>{selectedJob.title}</h3>

            </div>

            <span
              className={
                `rcm-job-status rcm-job-status-${statusClass}`
              }
            >

              <span className="rcm-job-status-dot" />

              {formatLabel(selectedJob.status)}

            </span>

          </div>


          {/* Job Information Grid */}

          <div className="rcm-job-info-grid">

            <JobInfoItem
              icon={Building2}
              label="Company"
              value={
                selectedJob.company_name ||
                'Not specified'
              }
            />

            <JobInfoItem
              icon={MapPin}
              label="Location"
              value={
                selectedJob.location ||
                'Not specified'
              }
            />

            <JobInfoItem
              icon={BriefcaseBusiness}
              label="Employment Type"
              value={
                formatLabel(selectedJob.job_type)
              }
            />

            <JobInfoItem
              icon={Monitor}
              label="Work Mode"
              value={
                formatLabel(selectedJob.work_mode)
              }
            />

            <JobInfoItem
              icon={Clock3}
              label="Experience Required"
              value={formatExperience(
                selectedJob.min_experience,
                selectedJob.max_experience
              )}
            />

            <JobInfoItem
              icon={Users}
              label="Total Applicants"
              value={selectedJob.total_applicants}
            />

          </div>


          {/* Job Created Date */}

          {selectedJob.created_at &&
            Number.isFinite(
              Date.parse(selectedJob.created_at)
            ) && (

              <div className="rcm-job-created-date">

                <CalendarDays
                  size={15}
                  aria-hidden="true"
                />

                <span>

                  Created on
                  {' '}
                  {new Date(
                    selectedJob.created_at
                  ).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}

                </span>

              </div>

            )}

        </div>

      )}

    </section>

  )

}

export default JobSelector
