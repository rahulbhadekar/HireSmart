
import {
  Users,
  ListOrdered,
  ChartNoAxesColumn,
  Target,
  FileSearch,
  FileQuestion,
  LockKeyhole,
  ListFilter,
  ChartNoAxesCombined,
  ShieldCheck,
} from 'lucide-react'


// ==========================================
// Format Matching Score
// ==========================================

function formatScore(score) {

  if (
    score === null ||
    score === undefined ||
    !Number.isFinite(score)
  ) {
    return 'N/A'
  }

  return `${Number(score.toFixed(2))}%`

}


// ==========================================
// Format Statistics Count
// ==========================================

function formatCount(value) {

  return Number.isSafeInteger(value)
    ? value.toLocaleString('en-IN')
    : 'N/A'

}


// ==========================================
// Reusable Statistics Card
// ==========================================

function MatchingStatCard({

  icon: Icon,
  label,
  value,
  description,
  theme,

}) {

  return (

    <article
      className={`rcm-metric-card rcm-metric-${theme}`}
    >

      <div className="rcm-metric-top">

        <div className="rcm-metric-icon">

          <Icon
            size={23}
            aria-hidden="true"
          />

        </div>

        <span className="rcm-metric-decoration" />

      </div>

      <div className="rcm-metric-content">

        <p className="rcm-metric-label">
          {label}
        </p>

        <strong className="rcm-metric-value">
          {value}
        </strong>

        <p className="rcm-metric-description">
          {description}
        </p>

      </div>

    </article>

  )

}


// ==========================================
// Evaluation Breakdown Component
// ==========================================

function EvaluationBreakdown({
  statistics,
}) {

  const total = statistics.total_applicants

  const categories = [

    {
      label: 'Complete',
      count: statistics.complete_evaluations,
      theme: 'complete',
    },

    {
      label: 'Partial',
      count: statistics.partial_evaluations,
      theme: 'partial',
    },

    {
      label: 'Insufficient evidence',
      count: statistics.insufficient_data,
      theme: 'insufficient',
    },

    {
      label: 'Not applicable',
      count: statistics.not_applicable,
      theme: 'not-applicable',
    },

    {
      label: 'Restricted',
      count: statistics.restricted_profiles,
      theme: 'restricted',
    },

  ]


  return (

    <section
      className="rcm-breakdown"
      aria-labelledby="rcm-breakdown-heading"
    >

      <div className="rcm-breakdown-header">

        <div>

          <h3 id="rcm-breakdown-heading">
            Evaluation Breakdown
          </h3>

          <p>
            Distribution of applicant evaluation statuses
          </p>

        </div>

        <span className="rcm-breakdown-total">

          {formatCount(total)}
          {' '}
          {total === 1 ? 'applicant' : 'applicants'}

        </span>

      </div>


      {/* Evaluation Distribution Bar */}

      <div
        className="rcm-breakdown-bar"
        aria-hidden="true"
      >

        {total > 0 &&
          categories.map((category) => {

            if (category.count === 0) {
              return null
            }

            const percentage =
              (category.count / total) * 100

            return (

              <div
                key={category.theme}
                className={
                  `rcm-breakdown-segment rcm-segment-${category.theme}`
                }
                style={{
                  width: `${percentage}%`,
                }}
                title={
                  `${category.label}: ${category.count}`
                }
              />

            )

          })}

      </div>


      {/* Evaluation Legend */}

      <div className="rcm-breakdown-legend">

        {categories.map((category) => {

          const percentage =
            total > 0
              ? (category.count / total) * 100
              : 0

          return (

            <div
              key={category.theme}
              className="rcm-legend-item"
            >

              <div className="rcm-legend-label">

                <span
                  className={
                    `rcm-legend-dot rcm-segment-${category.theme}`
                  }
                  aria-hidden="true"
                />

                <span>{category.label}</span>

              </div>

              <div className="rcm-legend-value">

                <strong>
                  {formatCount(category.count)}
                </strong>

                <span>
                  {percentage.toFixed(1)}%
                </span>

              </div>

            </div>

          )

        })}

      </div>

      {total === 0 && (

        <p className="rcm-breakdown-empty">
          No applicant evaluations are available yet.
        </p>

      )}

    </section>

  )

}


// ==========================================
// Main Matching Statistics Component
// ==========================================

function MatchingStats({

  statistics,

}) {

  if (!statistics) {
    return null
  }


  // ========================================
  // Dynamic Statistics Configuration
  // ========================================

  const metrics = [

    {
      icon: Users,
      label: 'Total Applicants',
      value: formatCount(
        statistics.total_applicants
      ),
      description: 'Applications received',
      theme: 'indigo',
    },

    {
      icon: ListOrdered,
      label: 'Ranked Candidates',
      value: formatCount(
        statistics.ranked_candidates
      ),
      description: 'Complete evaluations',
      theme: 'green',
    },

    {
      icon: ChartNoAxesColumn,
      label: 'Average Match',
      value: formatScore(
        statistics.average_complete_score
      ),
      description: 'Complete evaluations only',
      theme: 'cyan',
    },

    {
      icon: Target,
      label: 'Highest Match',
      value: formatScore(
        statistics.highest_complete_score
      ),
      description: 'Highest complete score',
      theme: 'purple',
    },

    {
      icon: FileSearch,
      label: 'Partial Evaluations',
      value: formatCount(
        statistics.partial_evaluations
      ),
      description: 'Additional evidence needed',
      theme: 'amber',
    },

    {
      icon: FileQuestion,
      label: 'Insufficient Evidence',
      value: formatCount(
        statistics.insufficient_data
      ),
      description: 'Not enough information',
      theme: 'orange',
    },

    {
      icon: LockKeyhole,
      label: 'Restricted Profiles',
      value: formatCount(
        statistics.restricted_profiles
      ),
      description: 'Professional evidence unavailable',
      theme: 'slate',
    },

    {
      icon: ListFilter,
      label: 'Unranked Candidates',
      value: formatCount(
        statistics.unranked_candidates
      ),
      description: 'Not included in ranking',
      theme: 'blue',
    },

  ]


  return (

    <section
      className="rcm-matching-overview"
      aria-labelledby="rcm-overview-heading"
    >

      {/* Statistics Header */}

      <div className="rcm-overview-header">

        <div className="rcm-overview-heading">

          <div className="rcm-overview-icon">

            <ChartNoAxesCombined
              size={25}
              aria-hidden="true"
            />

          </div>

          <div>

            <h2 id="rcm-overview-heading">
              Matching Overview
            </h2>

            <p>
              Candidate evaluation analytics
            </p>

          </div>

        </div>

        <span className="rcm-overview-source">
          Latest matching report
        </span>

      </div>


      {/* Statistics Cards */}

      <div className="rcm-metric-grid">

        {metrics.map((metric) => (

          <MatchingStatCard
            key={metric.label}
            {...metric}
          />

        ))}

      </div>


      {/* Evaluation Breakdown */}

      <EvaluationBreakdown
        statistics={statistics}
      />


      {/* Responsible Matching Notice */}

      <div className="rcm-statistics-notice">

        <ShieldCheck
          size={19}
          aria-hidden="true"
        />

        <p>

          Average and highest scores are calculated
          only from complete evaluations. Restricted
          and incomplete evaluations are not ranked.
          All results require human review.

        </p>

      </div>

    </section>

  )

}

export default MatchingStats
