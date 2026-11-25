
import {
  BrainCircuit,
  X,
  ShieldCheck,
  LockKeyhole,
  AlertCircle,
  LoaderCircle,
  ChartNoAxesCombined,
  BriefcaseBusiness,
  CheckCircle2,
  FileSearch,
  Info,
} from 'lucide-react'

import MatchScoreCircle from './MatchScoreCircle'
import SkillMatchBreakdown from './SkillMatchBreakdown'


// ==========================================
// Formatting Helpers
// ==========================================

function formatScore(value) {

  return (
    typeof value === 'number' &&
    Number.isFinite(value) &&
    value >= 0 &&
    value <= 100
  )
    ? `${Number(value.toFixed(2))}%`
    : 'N/A'

}


function formatLabel(value) {

  if (typeof value !== 'string' || !value) {
    return 'Not available'
  }

  return value
    .toLowerCase()
    .replaceAll('_', ' ')
    .replace(/\b\w/g, (letter) =>
      letter.toUpperCase()
    )

}


function formatYears(value) {

  return (
    typeof value === 'number' &&
    Number.isFinite(value) &&
    value >= 0
  )
    ? `${value} ${value === 1 ? 'year' : 'years'}`
    : 'Not available'

}


function getMessages(items) {

  if (!Array.isArray(items)) {
    return []
  }

  return items
    .map((item) =>
      typeof item === 'string'
        ? item
        : item?.message
    )
    .filter(
      (message) =>
        typeof message === 'string' &&
        message.trim().length > 0
    )

}


// ==========================================
// Analysis Section Header
// ==========================================

function AnalysisHeading({
  icon: Icon,
  title,
  description,
}) {

  return (

    <div className="rcm-analysis-heading">

      <div className="rcm-analysis-icon">

        <Icon
          size={22}
          aria-hidden="true"
        />

      </div>

      <div>

        <h3>{title}</h3>

        <p>{description}</p>

      </div>

    </div>

  )

}


// ==========================================
// Score Component
// ==========================================

function ScoreComponent({
  component,
}) {

  const hasScore =
    typeof component.score === 'number' &&
    Number.isFinite(component.score) &&
    component.score >= 0 &&
    component.score <= 100

  const informational =
    component.status === 'INFORMATIONAL_ONLY'

  const notApplicable =
    component.status === 'NOT_APPLICABLE'

  return (

    <div className="rcm-score-component">

      <div className="rcm-score-component-header">

        <div>

          <h4>
            {formatLabel(component.name)}
          </h4>

          <span>

            {informational
              ? 'Informational only'
              : notApplicable
                ? 'Not applicable'
                : `Configured weight: ${component.weight}`}

          </span>

        </div>

        <strong>

          {formatScore(component.score)}

        </strong>

      </div>

      {hasScore && (

        <div
          className="rcm-progress-track"
          role="progressbar"
          aria-label={
            formatLabel(component.name)
          }
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={component.score}
        >

          <div
            className="rcm-progress-fill"
            style={{
              width: `${component.score}%`,
            }}
          />

        </div>

      )}

      <span className="rcm-component-status">

        {formatLabel(component.status)}

      </span>

    </div>

  )

}


// ==========================================
// Weighted Scoring Breakdown
// ==========================================

function ScoringBreakdown({
  scoring,
  textMatching,
}) {

  if (!scoring) {
    return null
  }

  const components =
    Array.isArray(scoring.components)
      ? scoring.components.filter(
          (component) =>
            component &&
            typeof component === 'object'
        )
      : []

  return (

    <section className="rcm-analysis-section">

      <AnalysisHeading
        icon={ChartNoAxesCombined}
        title="Weighted Scoring Breakdown"
        description="Individual evaluation components"
      />

      <div className="rcm-score-components">

        {components.map((component, index) => (

          <ScoreComponent
            key={`${component.name}-${index}`}
            component={component}
          />

        ))}

      </div>

      <div className="rcm-analysis-metric-grid">

        <div className="rcm-analysis-metric">

          <span>Overall Score</span>

          <strong>

            {formatScore(scoring.overall_score)}

          </strong>

        </div>

        <div className="rcm-analysis-metric">

          <span>Available Evidence Score</span>

          <strong>

            {formatScore(
              scoring.available_evidence_score
            )}

          </strong>

        </div>

        <div className="rcm-analysis-metric">

          <span>Evidence Coverage</span>

          <strong>

            {formatScore(
              scoring.evidence_coverage
            )}

          </strong>

        </div>

      </div>

      <div className="rcm-analysis-note">

        <Info size={18} />

        <p>

          The available evidence score is not a final
          ranking score when evaluation is incomplete.
          Text similarity is informational and is not
          included in the current overall score.

        </p>

      </div>

      {textMatching && (

        <div className="rcm-evidence-coverage">

          <span>TF-IDF Text Similarity</span>

          <strong>

            {formatScore(
              textMatching.text_similarity_score
            )}

          </strong>

        </div>

      )}

    </section>

  )

}


// ==========================================
// Experience Analysis
// ==========================================

function ExperienceAnalysis({
  experience,
}) {

  if (!experience) {
    return null
  }

  const metrics = [

    {
      label: 'Candidate Experience',
      value: formatYears(
        experience.candidate_experience
      ),
    },

    {
      label: 'Minimum Requirement',
      value: formatYears(
        experience.min_experience
      ),
    },

    {
      label: 'Maximum Stated Experience',
      value:
        experience.max_experience === null
          ? 'Not specified'
          : formatYears(
              experience.max_experience
            ),
    },

    {
      label: 'Experience Gap',
      value: formatYears(
        experience.experience_gap
      ),
    },

  ]

  return (

    <section className="rcm-analysis-section">

      <AnalysisHeading
        icon={BriefcaseBusiness}
        title="Experience Analysis"
        description="Comparison against experience requirements"
      />

      <div className="rcm-analysis-metric-grid">

        {metrics.map((metric) => (

          <div
            key={metric.label}
            className="rcm-analysis-metric"
          >

            <span>{metric.label}</span>

            <strong className="rcm-experience-value">

              {metric.value}

            </strong>

          </div>

        ))}

      </div>

      <div className="rcm-evidence-coverage">

        <span>Experience Match Score</span>

        <strong>

          {formatScore(
            experience.experience_score
          )}

        </strong>

      </div>

      <div className="rcm-analysis-note">

        <Info size={18} />

        <div>

          <strong>

            {formatLabel(
              experience.evaluation_status
            )}

          </strong>

          <p>

            {typeof experience.explanation === 'string'
              ? experience.explanation
              : 'Manual verification may be required.'}

          </p>

        </div>

      </div>

    </section>

  )

}


// ==========================================
// Explanation Message Group
// ==========================================

function ExplanationGroup({
  title,
  items,
  icon: Icon,
  theme,
}) {

  const messages = getMessages(items)

  if (messages.length === 0) {
    return null
  }

  return (

    <div
      className={
        `rcm-explanation-group rcm-explanation-${theme}`
      }
    >

      <div className="rcm-explanation-heading">

        <Icon size={19} />

        <h4>{title}</h4>

      </div>

      <ul>

        {messages.map((message, index) => (

          <li key={`${index}-${message}`}>

            {message}

          </li>

        ))}

      </ul>

    </div>

  )

}


// ==========================================
// Explainable Matching Results
// ==========================================

function MatchExplanation({
  explanation,
}) {

  if (!explanation) {
    return null
  }

  return (

    <section className="rcm-analysis-section">

      <AnalysisHeading
        icon={BrainCircuit}
        title="Explainable Matching Results"
        description="Rule-based evaluation explanations"
      />

      {typeof explanation.summary === 'string' && (

        <p className="rcm-explanation-summary">

          {explanation.summary}

        </p>

      )}

      <ExplanationGroup
        title="Detected Strengths"
        items={explanation.strengths}
        icon={CheckCircle2}
        theme="strength"
      />

      <ExplanationGroup
        title="Areas to Review"
        items={explanation.review_areas}
        icon={AlertCircle}
        theme="review"
      />

      <ExplanationGroup
        title="Missing Information"
        items={explanation.missing_information}
        icon={FileSearch}
        theme="information"
      />

      <ExplanationGroup
        title="Scoring Explanation"
        items={[
          explanation.score_explanation,
          explanation.experience_explanation,
          explanation.text_explanation,
        ]}
        icon={Info}
        theme="information"
      />

      {typeof explanation.disclaimer === 'string' && (

        <div className="rcm-analysis-note">

          <ShieldCheck size={18} />

          <p>{explanation.disclaimer}</p>

        </div>

      )}

    </section>

  )

}


// ==========================================
// Main Candidate Match Details
// ==========================================

function CandidateMatchDetails({

  candidateId,
  candidate,
  loading = false,
  error = '',
  onClose,
  onRetry,

}) {

  if (!candidateId) {
    return null
  }

  const currentCandidate =
    candidate?.candidate_id === candidateId
      ? candidate
      : null

  const isRestricted =
    currentCandidate?.evaluation_status ===
      'ACCESS_RESTRICTED' ||
    currentCandidate?.privacy?.profile_access_allowed
      !== true

  const matching =
    !isRestricted
      ? currentCandidate?.matching
      : null

  const isComplete =
    !isRestricted &&
    currentCandidate?.evaluation_status ===
      'COMPLETE_EVALUATION'

  return (

    <section
      className="rcm-details-panel"
      aria-labelledby="rcm-details-heading"
      aria-busy={loading}
    >

      {/* Details Header */}

      <div className="rcm-details-header">

        <div className="rcm-details-heading">

          <div className="rcm-details-icon">

            <BrainCircuit size={27} />

          </div>

          <div>

            <h2 id="rcm-details-heading">

              Candidate Match Analysis

            </h2>

            <p>

              Candidate #{candidateId}

              {currentCandidate && (
                ` · Application #${currentCandidate.application_id}`
              )}

            </p>

          </div>

        </div>

        <button
          type="button"
          className="rcm-details-close"
          onClick={onClose}
          aria-label="Close candidate match analysis"
        >

          <X size={22} />

        </button>

      </div>

      {/* Loading State */}

      {loading && (

        <div
          className="rcm-state"
          role="status"
        >

          <LoaderCircle
            size={34}
            className="rcm-spin"
          />

          <h2>Loading Match Analysis</h2>

          <p>
            Retrieving available candidate evidence...
          </p>

        </div>

      )}

      {/* Error State */}

      {!loading && error && (

        <div
          className="rcm-state"
          role="alert"
        >

          <AlertCircle size={34} />

          <h2>Unable to Load Analysis</h2>

          <p>{error}</p>

          <button
            type="button"
            onClick={onRetry}
          >

            Try Again

          </button>

        </div>

      )}

      {/* Restricted Candidate */}

      {!loading &&
        !error &&
        currentCandidate &&
        isRestricted && (

          <div className="rcm-details-restricted">

            <div className="rcm-details-lock-icon">

              <LockKeyhole size={34} />

            </div>

            <h3>
              Professional Evidence Unavailable
            </h3>

            <p>

              This applicant's professional evidence
              is restricted. Matching scores, skill
              analysis and experience information
              are unavailable.

            </p>

            <span>Not ranked</span>

          </div>

        )}

      {/* Authorized Candidate Analysis */}

      {!loading &&
        !error &&
        currentCandidate &&
        !isRestricted &&
        matching && (

          <div className="rcm-details-content">

            {/* Score Summary */}

            <section className="rcm-details-summary">

              <MatchScoreCircle
                score={
                  isComplete
                    ? currentCandidate.overall_score
                    : null
                }
                size={130}
                label="Overall Match"
              />

              <div className="rcm-details-summary-info">

                <h3>

                  {formatLabel(
                    currentCandidate.evaluation_status
                  )}

                </h3>

                <p>

                  Evidence coverage:
                  {' '}
                  <strong>

                    {formatScore(
                      currentCandidate.evidence_coverage
                    )}

                  </strong>

                </p>

                <p>

                  Application status:
                  {' '}
                  {formatLabel(
                    currentCandidate.application_status
                  )}

                </p>

                <span className="rcm-review-label">

                  <ShieldCheck size={16} />

                  Manual review required

                </span>

              </div>

            </section>

            <ScoringBreakdown
              scoring={matching.scoring}
              textMatching={matching.text_matching}
            />

            <SkillMatchBreakdown
              analysis={matching.skill_gap_analysis}
            />

            <ExperienceAnalysis
              experience={matching.experience_matching}
            />

            <MatchExplanation
              explanation={matching.explanation}
            />

          </div>

        )}

      {/* Empty Analysis */}

      {!loading &&
        !error &&
        !currentCandidate && (

          <div
            className="rcm-state"
            role="status"
          >

            <FileSearch size={32} />

            <p>
              Candidate analysis is not available yet.
            </p>

          </div>

        )}

      {/* Footer */}

      <div className="rcm-details-footer">

        <ShieldCheck size={18} />

        <p>

          No automated hiring decision has been made.
          All candidate evaluations require human review.

        </p>

      </div>

    </section>

  )

}

export default CandidateMatchDetails
