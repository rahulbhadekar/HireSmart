function SkeletonBlock({
  width = '100%',
  height = 16,
  className = '',
}) {
  return (
    <div
      className={`rcm-skeleton-block ${className}`}
      style={{ width, height }}
    />
  )
}

function MatchingSkeleton({
  type = 'report',
}) {
  return (
    <section
      className="rcm-skeleton-container"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <span className="rcm-skeleton-label">
        {type === 'jobs'
          ? 'Loading your jobs...'
          : 'Analyzing available candidate evidence...'}
      </span>

      <div
        className="rcm-skeleton-content"
        aria-hidden="true"
      >
        {type === 'jobs' ? (
          <div className="rcm-skeleton-panel">
            <SkeletonBlock width="35%" height={22} />
            <SkeletonBlock width="60%" height={12} />
            <SkeletonBlock height={48} />

            <div className="rcm-skeleton-grid">
              {Array.from({ length: 4 }, (_, index) => (
                <div
                  key={index}
                  className="rcm-skeleton-stat"
                >
                  <SkeletonBlock width="65%" />
                  <SkeletonBlock width="85%" height={22} />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="rcm-skeleton-grid">
              {Array.from({ length: 4 }, (_, index) => (
                <div
                  key={index}
                  className="rcm-skeleton-stat"
                >
                  <SkeletonBlock
                    width={42}
                    height={42}
                  />

                  <SkeletonBlock
                    width="65%"
                    height={13}
                  />

                  <SkeletonBlock
                    width="40%"
                    height={30}
                  />

                  <SkeletonBlock
                    width="85%"
                    height={10}
                  />
                </div>
              ))}
            </div>

            <div className="rcm-skeleton-panel">
              <SkeletonBlock width="40%" height={22} />

              <div className="rcm-skeleton-filter-grid">
                <SkeletonBlock height={46} />
                <SkeletonBlock height={46} />
                <SkeletonBlock height={46} />
              </div>
            </div>

            {Array.from({ length: 2 }, (_, index) => (
              <div
                key={index}
                className="rcm-skeleton-candidate"
              >
                <SkeletonBlock
                  width={65}
                  height={65}
                  className="rcm-skeleton-circle"
                />

                <div className="rcm-skeleton-candidate-info">
                  <SkeletonBlock width="45%" height={20} />
                  <SkeletonBlock width="75%" height={13} />
                  <SkeletonBlock width="60%" height={13} />
                  <SkeletonBlock width="90%" height={8} />
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </section>
  )
}

export default MatchingSkeleton