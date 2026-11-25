
import { Link } from 'react-router-dom'

import {
  ArrowRight,
  BrainCircuit,
  CalendarDays,
  FileSearch,
  Sparkles,
  Target,
} from 'lucide-react'

import DashboardSectionCard from './DashboardSectionCard'


function getValidScore(value) {
  if (value === null || value === undefined || value === '') {
    return null
  }

  const score = Number(value)

  if (!Number.isFinite(score)) {
    return null
  }

  return Math.min(100, Math.max(0, score))
}


function getScoreLabel(score) {
  if (score >= 90) return 'Excellent Match'
  if (score >= 75) return 'Strong Match'
  if (score >= 50) return 'Moderate Match'
  if (score >= 25) return 'Limited Match'
  return 'Low Match'
}


function formatAnalysisDate(value) {
  if (!value) return null

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return null
  }

  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date)
}


export default function ResumeIntelligence({
  resumeIntelligence,
}) {
  const intelligence = resumeIntelligence ?? {}

  const totalAnalyses = Math.max(
    0,
    Number(intelligence.total_analyses) || 0
  )

  const score = getValidScore(
    intelligence.match_score
  )

  const hasScore = score !== null

  const missingSkills = Array.isArray(
    intelligence.missing_skills
  )
    ? intelligence.missing_skills.filter(
        (skill) =>
          typeof skill === 'string' &&
          skill.trim().length > 0
      )
    : []

  const lastAnalyzed = formatAnalysisDate(
    intelligence.last_analyzed_at
  )

  const latestScoredAnalysis =
    intelligence.latest_scored_analysis ?? null

  const jobTitle =
    latestScoredAnalysis?.job_title || null

  const scoreLabel = hasScore
    ? getScoreLabel(score)
    : null

  const hasAnalysis =
    intelligence.has_analysis === true ||
    totalAnalyses > 0

  const circleRadius = 52
  const circumference = 2 * Math.PI * circleRadius

  const dashOffset = hasScore
    ? circumference * (1 - score / 100)
    : circumference

  return (
    <DashboardSectionCard
      title="Resume Intelligence"
      description="Insights from your resume analyses."
      icon={BrainCircuit}
      className="h-full"
      action={
        <Link
          to="/candidate/resume-analysis"
          className="
            inline-flex min-h-10 items-center gap-1
            text-sm font-semibold text-violet-600
            hover:text-violet-800
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-violet-500
          "
        >
          View Analysis
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      }
    >
      {!hasAnalysis ? (
        <div className="
          flex min-h-72 flex-col items-center
          justify-center text-center
        ">
          <div className="
            flex h-16 w-16 items-center
            justify-center rounded-2xl
            bg-violet-50 text-violet-600
          ">
            <FileSearch size={30} aria-hidden="true" />
          </div>

          <h3 className="
            mt-4 font-semibold text-slate-900
          ">
            No resume analysis yet
          </h3>

          <p className="
            mt-2 max-w-sm text-sm
            leading-relaxed text-slate-500
          ">
            Analyze your resume to understand
            its skills and compare it with
            job requirements.
          </p>

          <Link
            to="/candidate/resume-analysis"
            className="
              mt-5 inline-flex min-h-10
              items-center gap-2 rounded-lg
              bg-violet-600 px-4 py-2
              text-sm font-semibold text-white
              hover:bg-violet-700
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-violet-500
              focus-visible:ring-offset-2
            "
          >
            Analyze Resume
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="space-y-5">

          {/* Match Score */}

          {hasScore ? (
            <div className="
              flex flex-col items-center
              rounded-xl bg-slate-50
              px-4 py-5 text-center
            ">
              <div
                className="relative h-36 w-36"
                role="img"
                aria-label={`Latest scored job match: ${score} percent, ${scoreLabel}`}
              >
                <svg
                  viewBox="0 0 140 140"
                  className="h-full w-full"
                  aria-hidden="true"
                >
                  <circle
                    cx="70"
                    cy="70"
                    r={circleRadius}
                    fill="none"
                    stroke="#e9d5ff"
                    strokeWidth="11"
                  />

                  <circle
                    cx="70"
                    cy="70"
                    r={circleRadius}
                    fill="none"
                    stroke="#7c3aed"
                    strokeWidth="11"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    transform="rotate(-90 70 70)"
                  />
                </svg>

                <div className="
                  absolute inset-0
                  flex flex-col items-center
                  justify-center
                ">
                  <span className="
                    text-3xl font-bold
                    tabular-nums text-slate-900
                  ">
                    {score}%
                  </span>

                  <span className="
                    mt-1 text-xs text-slate-500
                  ">
                    Job Match
                  </span>
                </div>
              </div>

              <p className="
                mt-3 text-sm font-semibold
                text-violet-700
              ">
                {scoreLabel}
              </p>

              {jobTitle && (
                <p className="
                  mt-1 text-xs text-slate-500
                ">
                  Compared with: {jobTitle}
                </p>
              )}
            </div>
          ) : (
            <div className="
              rounded-xl bg-violet-50 p-4
            ">
              <div className="
                flex items-start gap-3
              ">
                <Target
                  size={20}
                  className="
                    mt-0.5 shrink-0
                    text-violet-600
                  "
                  aria-hidden="true"
                />

                <div>
                  <p className="
                    text-sm font-semibold
                    text-violet-900
                  ">
                    Resume analysis available
                  </p>

                  <p className="
                    mt-1 text-xs leading-relaxed
                    text-violet-700
                  ">
                    You have analyzed your resume,
                    but a job-specific match score
                    is not available yet.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Analysis Statistics */}

          <div className="
            grid grid-cols-2 gap-3
          ">
            <div className="
              rounded-xl border
              border-slate-100 p-4
            ">
              <p className="
                text-2xl font-bold
                tabular-nums text-slate-900
              ">
                {totalAnalyses}
              </p>

              <p className="
                mt-1 text-xs text-slate-500
              ">
                Total Analyses
              </p>
            </div>

            <div className="
              rounded-xl border
              border-slate-100 p-4
            ">
              <p className="
                text-2xl font-bold
                tabular-nums text-slate-900
              ">
                {missingSkills.length}
              </p>

              <p className="
                mt-1 text-xs text-slate-500
              ">
                Missing Skills
              </p>
            </div>
          </div>

          {/* Missing Skills */}

          {hasScore && (
            <div>
              <h3 className="
                text-sm font-semibold
                text-slate-900
              ">
                Skills to Improve
              </h3>

              {missingSkills.length > 0 ? (
                <div className="
                  mt-3 flex flex-wrap gap-2
                ">
                  {missingSkills.map((skill, index) => (
                    <span
                      key={`${skill}-${index}`}
                      className="
                        rounded-lg bg-amber-50
                        px-3 py-1.5
                        text-xs font-medium
                        text-amber-800
                      "
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="
                  mt-2 text-xs leading-relaxed
                  text-slate-500
                ">
                  No missing skills were identified
                  in the latest scored analysis.
                </p>
              )}
            </div>
          )}

          {/* Last Analysis */}

          {lastAnalyzed && (
            <div className="
              flex items-center gap-2
              text-xs text-slate-500
            ">
              <CalendarDays
                size={15}
                aria-hidden="true"
              />

              Last analyzed: {lastAnalyzed}
            </div>
          )}

          {/* Footer Note */}

          <div className="
            rounded-xl bg-violet-50 p-3
          ">
            <div className="
              flex items-start gap-2
            ">
              <Sparkles
                size={16}
                className="
                  mt-0.5 shrink-0
                  text-violet-600
                "
                aria-hidden="true"
              />

              <p className="
                text-xs leading-relaxed
                text-violet-800
              ">
                Match scores are based on
                detected resume skills and
                job requirements. They do not
                predict hiring outcomes.
              </p>
            </div>
          </div>
        </div>
      )}
    </DashboardSectionCard>
  )
}
