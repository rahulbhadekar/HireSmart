
function MatchScoreCircle({
  score,
  size = 100,
  label = 'Match Score',
}) {

  const hasScore =
    typeof score === 'number' &&
    Number.isFinite(score) &&
    score >= 0 &&
    score <= 100

  const radius = 42

  const circumference =
    2 * Math.PI * radius

  const progress = hasScore
    ? (score / 100) * circumference
    : 0

  const displayScore = hasScore
    ? `${Number(score.toFixed(1))}%`
    : 'N/A'

  return (

    <div
      className="rcm-score-circle"
      style={{
        width: size,
        height: size,
      }}
      role="img"
      aria-label={`${label}: ${displayScore}`}
    >

      <svg
        viewBox="0 0 100 100"
        aria-hidden="true"
      >

        {/* Background Circle */}

        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="7"
        />

        {/* Score Progress */}

        {hasScore && (

          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="#6366f1"
            strokeWidth="7"
            strokeDasharray={
              `${progress} ${circumference}`
            }
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
            className="rcm-score-progress"
          />

        )}

      </svg>

      <div
        className="rcm-score-circle-content"
        aria-hidden="true"
      >

        <strong>{displayScore}</strong>

        <span>{label}</span>

      </div>

    </div>

  )

}

export default MatchScoreCircle
