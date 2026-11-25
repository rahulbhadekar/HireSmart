
import {
  Code2,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Layers3,
} from 'lucide-react'


// ==========================================
// Formatting Helpers
// ==========================================

function formatScore(score) {
  return (
    typeof score === 'number' &&
    Number.isFinite(score) &&
    score >= 0 &&
    score <= 100
  )
    ? `${Number(score.toFixed(2))}%`
    : 'N/A'
}


function formatCount(value) {
  return Number.isSafeInteger(value) &&
    value >= 0
    ? value
    : 'N/A'
}


function getSkills(value) {

  if (!Array.isArray(value)) {
    return []
  }

  return [...new Set(
    value.filter(
      (skill) =>
        typeof skill === 'string' &&
        skill.trim().length > 0
    )
  )]

}


// ==========================================
// Skill Tags
// ==========================================

function SkillTags({
  title,
  skills,
  theme,
  icon: Icon,
}) {

  const items = getSkills(skills)

  if (items.length === 0) {
    return null
  }

  return (

    <div className="rcm-analysis-skill-group">

      <h4>
        {title} ({items.length})
      </h4>

      <div className="rcm-skill-tags">

        {items.map((skill) => (

          <span
            key={skill}
            className={
              `rcm-skill-tag rcm-skill-${theme}`
            }
          >

            <Icon
              size={13}
              aria-hidden="true"
            />

            {skill}

          </span>

        ))}

      </div>

    </div>

  )

}


// ==========================================
// Individual Skill Category
// ==========================================

function SkillCategory({
  title,
  description,
  category,
}) {

  if (!category) {
    return null
  }

  const coverage = category.coverage

  const hasCoverage =
    typeof coverage === 'number' &&
    Number.isFinite(coverage) &&
    coverage >= 0 &&
    coverage <= 100

  const isNotApplicable =
    category.evaluation_status ===
      'NOT_APPLICABLE'

  const isInsufficient =
    category.evaluation_status ===
      'INSUFFICIENT_DATA'

  return (

    <article className="rcm-skill-category">

      <div className="rcm-skill-category-header">

        <div>

          <h3>{title}</h3>

          <p>{description}</p>

        </div>

        <strong className="rcm-category-score">

          {formatScore(coverage)}

        </strong>

      </div>

      <div className="rcm-category-count">

        <span>
          {formatCount(category.matched_count)}
          {' detected'}
        </span>

        <span>
          {formatCount(category.total_skills)}
          {' configured'}
        </span>

      </div>

      {hasCoverage && (

        <div
          className="rcm-progress-track"
          role="progressbar"
          aria-label={`${title} coverage`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={coverage}
        >

          <div
            className="rcm-progress-fill"
            style={{
              width: `${coverage}%`,
            }}
          />

        </div>

      )}

      {isNotApplicable && (

        <p className="rcm-analysis-muted">

          No skills are configured in this category.

        </p>

      )}

      {isInsufficient && (

        <p className="rcm-analysis-muted">

          Available candidate evidence is insufficient
          to evaluate these skills.

        </p>

      )}

      <SkillTags
        title="Detected Skills"
        skills={category.matched_skills}
        theme="detected"
        icon={CheckCircle2}
      />

      <SkillTags
        title="Skills Not Detected — Verify Manually"
        skills={category.not_detected_skills}
        theme="review"
        icon={AlertCircle}
      />

      <SkillTags
        title="Unconfirmed Skills"
        skills={category.unconfirmed_skills}
        theme="unconfirmed"
        icon={HelpCircle}
      />

    </article>

  )

}


// ==========================================
// Main Skill Breakdown Component
// ==========================================

function SkillMatchBreakdown({
  analysis,
}) {

  if (!analysis) {

    return (

      <section className="rcm-analysis-section">

        <h3>Skill Gap Analysis</h3>

        <p className="rcm-analysis-muted">

          Skill analysis is unavailable.

        </p>

      </section>

    )

  }

  const summary = analysis.summary || {}

  const metrics = [

    {
      label: 'Job Skills',
      value: summary.total_job_skills,
    },

    {
      label: 'Detected Matches',
      value: summary.total_matched_skills,
    },

    {
      label: 'Not Detected',
      value: summary.total_not_detected_skills,
    },

    {
      label: 'Unconfirmed',
      value: summary.total_unconfirmed_skills,
    },

  ]

  return (

    <section className="rcm-analysis-section">

      <div className="rcm-analysis-heading">

        <div className="rcm-analysis-icon">

          <Code2 size={22} />

        </div>

        <div>

          <h3>Skill Gap Analysis</h3>

          <p>
            Comparison of available skills and
            job requirements
          </p>

        </div>

      </div>

      {/* Skill Summary */}

      <div className="rcm-analysis-metric-grid">

        {metrics.map((metric) => (

          <div
            key={metric.label}
            className="rcm-analysis-metric"
          >

            <span>{metric.label}</span>

            <strong>

              {formatCount(metric.value)}

            </strong>

          </div>

        ))}

      </div>

      {/* Overall Skill Coverage */}

      <div className="rcm-evidence-coverage">

        <span>Overall Skill Coverage</span>

        <strong>

          {formatScore(
            summary.overall_skill_coverage
          )}

        </strong>

      </div>

      {/* Required Skills */}

      <SkillCategory
        title="Required Skills"
        description="Configured mandatory requirements"
        category={analysis.required_skills}
      />

      {/* Optional Skills */}

      <SkillCategory
        title="Optional Skills"
        description="Configured preferred requirements"
        category={analysis.optional_skills}
      />

      {/* Additional Skills */}

      <SkillCategory
        title="Additional Description Skills"
        description="Skills detected in the job description"
        category={analysis.additional_skills}
      />

      {/* Other Candidate Skills */}

      <SkillTags
        title="Other Candidate Skills"
        skills={analysis.other_candidate_skills}
        theme="unconfirmed"
        icon={Layers3}
      />

      <div className="rcm-analysis-note">

        <AlertCircle size={18} />

        <p>

          Detected skills do not establish verified
          proficiency. Skills that were not detected
          may still be present and should be verified
          manually.

        </p>

      </div>

    </section>

  )

}

export default SkillMatchBreakdown
