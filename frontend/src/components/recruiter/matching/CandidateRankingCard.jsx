
import {
  UserRound,
  Award,
  CalendarDays,
  ArrowRight,
  ShieldCheck,
  LockKeyhole,
  CheckCircle2,
  AlertCircle,
  Layers3,
} from 'lucide-react'

import MatchScoreCircle from './MatchScoreCircle'


// ==========================================
// Evaluation Status Configuration
// ==========================================

const EVALUATION_CONFIG = {

  COMPLETE_EVALUATION: {
    label: 'Complete Evaluation',
    theme: 'complete',
  },

  PARTIAL_EVALUATION: {
    label: 'Partial Evaluation',
    theme: 'partial',
  },

  INSUFFICIENT_DATA: {
    label: 'Insufficient Evidence',
    theme: 'insufficient',
  },

  NO_APPLICABLE_COMPONENTS: {
    label: 'Not Applicable',
    theme: 'not-applicable',
  },

  ACCESS_RESTRICTED: {
    label: 'Access Restricted',
    theme: 'restricted',
  },

}


// ==========================================
// Formatting Helpers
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


function formatDate(value) {

  if (
    !value ||
    !Number.isFinite(Date.parse(value))
  ) {
    return 'Date unavailable'
  }

  return new Date(value).toLocaleDateString(
    'en-IN',
    {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }
  )

}


// ==========================================
// Score Progress Component
// ==========================================

function ScoreProgress({
  label,
  score,
}) {

  const hasScore =
    typeof score === 'number' &&
    Number.isFinite(score) &&
    score >= 0 &&
    score <= 100

  return (

    <div className="rcm-candidate-progress">

      <div className="rcm-progress-heading">

        <span>{label}</span>

        <strong>
          {formatScore(score)}
        </strong>

      </div>

      {hasScore ? (

        <div
          className="rcm-progress-track"
          role="progressbar"
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={score}
        >

          <div
            className="rcm-progress-fill"
            style={{
              width: `${score}%`,
            }}
          />

        </div>

      ) : (

        <div className="rcm-progress-unavailable">

          Score unavailable

        </div>

      )}

    </div>

  )

}


// ==========================================
// Skill Preview Component
// ==========================================

function SkillPreview({
  matchedSkills = [],
  missingSkills = [],
}) {

  const matched = Array.isArray(matchedSkills)
    ? matchedSkills
    : []

  const missing = Array.isArray(missingSkills)
    ? missingSkills
    : []

  if (
    matched.length === 0 &&
    missing.length === 0
  ) {
    return null
  }

  return (

    <div className="rcm-skill-preview">

      {/* Detected Required Skills */}

      {matched.length > 0 && (

        <div className="rcm-skill-preview-group">

          <h4>Detected Required Skills</h4>

          <div className="rcm-skill-tags">

            {matched.slice(0, 5).map((skill) => (

              <span
                key={skill}
                className="rcm-skill-tag rcm-skill-detected"
              >

                <CheckCircle2 size={13} />

                {skill}

              </span>

            ))}

            {matched.length > 5 && (

              <span className="rcm-skill-more">

                +{matched.length - 5} more

              </span>

            )}

          </div>

        </div>

      )}


      {/* Required Skills Not Detected */}

      {missing.length > 0 && (

        <div className="rcm-skill-preview-group">

          <h4>Required Skills to Verify</h4>

          <div className="rcm-skill-tags">

            {missing.slice(0, 5).map((skill) => (

              <span
                key={skill}
                className="rcm-skill-tag rcm-skill-review"
              >

                <AlertCircle size={13} />

                {skill}

              </span>

            ))}

            {missing.length > 5 && (

              <span className="rcm-skill-more">

                +{missing.length - 5} more

              </span>

            )}

          </div>

        </div>

      )}

    </div>

  )

}


// ==========================================
// Main Candidate Ranking Card
// ==========================================

function CandidateRankingCard({

  candidate,
  onViewDetails,
  selected = false,

}) {

  const status =
    EVALUATION_CONFIG[candidate.evaluation_status] ||
    {
      label: 'Unknown Evaluation',
      theme: 'restricted',
    }

  const isRestricted =
    candidate.evaluation_status ===
      'ACCESS_RESTRICTED' ||
    candidate.privacy?.profile_access_allowed !== true

  const matching = isRestricted
    ? null
    : candidate.matching

  const skillMatching =
    matching?.skill_matching

  const experienceMatching =
    matching?.experience_matching

  const skillGap =
    matching?.skill_gap_analysis

  const requiredSkills =
    skillGap?.required_skills

  const isComplete =
    !isRestricted &&
    candidate.evaluation_status ===
      'COMPLETE_EVALUATION'


  return (

    <article
      className={
        `rcm-ranking-card ${
          selected ? 'rcm-ranking-selected' : ''
        }`
      }
    >

      {/* Candidate Header */}

      <div className="rcm-ranking-header">

        <div className="rcm-ranking-identity">

          <div className="rcm-ranking-avatar">

            <UserRound
              size={26}
              aria-hidden="true"
            />

          </div>

          <div className="rcm-ranking-name">

            <h3>
              Candidate #{candidate.candidate_id}
            </h3>

            <p>
              Application #{candidate.application_id}
            </p>

            <span
              className={
                `rcm-evaluation-status rcm-evaluation-${status.theme}`
              }
            >

              <span className="rcm-status-dot" />

              {status.label}

            </span>

          </div>

        </div>

        <MatchScoreCircle
          score={
            isComplete
              ? candidate.overall_score
              : null
          }
          size={100}
        />

      </div>


      {/* Candidate Metadata */}

      <div className="rcm-ranking-meta">

        {isComplete &&
          candidate.rank !== null && (

            <span className="rcm-rank-label">

              <Award size={17} />

              Rank #{candidate.rank}

            </span>

          )}

        <span>

          <Layers3 size={15} />

          {formatLabel(
            candidate.application_status
          )}

        </span>

        <span>

          <CalendarDays size={15} />

          {formatDate(candidate.applied_at)}

        </span>

      </div>


      {/* Restricted Candidate */}

      {isRestricted ? (

        <div className="rcm-restricted-evidence">

          <LockKeyhole
            size={23}
            aria-hidden="true"
          />

          <div>

            <strong>
              Professional evidence unavailable
            </strong>

            <p>
              This applicant has not been ranked.
              Matching information is restricted.
            </p>

          </div>

        </div>

      ) : (

        <>

          {/* Evidence Coverage */}

          <div className="rcm-evidence-coverage">

            <span>Evidence Coverage</span>

            <strong>

              {formatScore(
                candidate.evidence_coverage
              )}

            </strong>

          </div>


          {/* Component Scores */}

          <div className="rcm-component-scores">

            <ScoreProgress
              label="Skill Match"
              score={skillMatching?.skill_score}
            />

            <ScoreProgress
              label="Experience Match"
              score={
                experienceMatching?.experience_score
              }
            />

          </div>


          {/* Partial Evaluation Notice */}

          {!isComplete && (

            <div className="rcm-partial-notice">

              <AlertCircle size={18} />

              <p>

                This evaluation is not ranked.
                Additional evidence or manual
                assessment may be required.

              </p>

            </div>

          )}


          {/* Required Skills Preview */}

          <SkillPreview
            matchedSkills={
              requiredSkills?.matched_skills
            }
            missingSkills={
              requiredSkills?.not_detected_skills
            }
          />

        </>

      )}


      {/* Candidate Card Footer */}

      <div className="rcm-ranking-footer">

        <span className="rcm-review-label">

          <ShieldCheck size={16} />

          Manual review required

        </span>

        <button
          type="button"
          className="rcm-view-details-button"
          onClick={() =>
            onViewDetails(candidate.candidate_id)
          }
          aria-label={
            `View match details for candidate ${candidate.candidate_id}`
          }
          aria-expanded={selected}
        >

          View Match Details

          <ArrowRight size={16} />

        </button>

      </div>

    </article>

  )

}

export default CandidateRankingCard
