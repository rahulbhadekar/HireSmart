import {
  BrainCircuit,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react'

function MatchingHeader({
  isRefreshing = false,
  onRefresh,
}) {
  return (
    <>
      <section className="rcm-hero">
        <div className="rcm-hero-content">
          <div className="rcm-hero-icon">
            <BrainCircuit size={30} />
          </div>

          <div>
            <p className="rcm-eyebrow">
              RECRUITMENT INTELLIGENCE
            </p>

            <h1>AI Candidate Matching</h1>

            <p>
              Evaluate candidate skills and experience
              against your job requirements.
            </p>
          </div>
        </div>

        <button
          type="button"
          className="rcm-refresh-button"
          onClick={onRefresh}
          disabled={isRefreshing}
        >
          <RefreshCw
            size={18}
            className={isRefreshing ? 'rcm-spin' : ''}
            aria-hidden="true"
          />

          {isRefreshing ? 'Refreshing...' : 'Refresh'}
        </button>
      </section>

      <section className="rcm-privacy-notice">
        <ShieldCheck size={22} />

        <div>
          <strong>
            Privacy-aware and explainable matching
          </strong>

          <p>
            Matching scores reflect available
            job-related evidence. All evaluations
            require human review.
          </p>
        </div>
      </section>
    </>
  )
}

export default MatchingHeader