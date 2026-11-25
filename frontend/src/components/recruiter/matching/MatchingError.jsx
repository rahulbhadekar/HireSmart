import {
  AlertCircle,
  RefreshCw,
} from 'lucide-react'

function MatchingError({
  title = 'Unable to Load Matching Report',
  message = 'Something went wrong. Please try again.',
  onRetry,
  retrying = false,
}) {
  return (
    <section
      className="rcm-feedback-panel rcm-error-panel"
      role="alert"
    >
      <div className="rcm-feedback-icon rcm-error-icon">
        <AlertCircle
          size={34}
          aria-hidden="true"
        />
      </div>

      <h2>{title}</h2>

      <p>{message}</p>

      {typeof onRetry === 'function' && (
        <button
          type="button"
          className="rcm-feedback-button"
          onClick={onRetry}
          disabled={retrying}
        >
          <RefreshCw
            size={17}
            className={retrying ? 'rcm-spin' : ''}
            aria-hidden="true"
          />

          {retrying ? 'Retrying...' : 'Try Again'}
        </button>
      )}
    </section>
  )
}

export default MatchingError