import {
  BriefcaseBusiness,
  Users,
  SearchX,
  RefreshCw,
  RotateCcw,
} from 'lucide-react'

const EMPTY_STATES = {
  jobs: {
    icon: BriefcaseBusiness,
    title: 'No Jobs Available',
    description:
      'Matching results will appear when jobs are available in your recruiter workspace.',
    action: 'Refresh Jobs',
    actionIcon: RefreshCw,
  },

  applicants: {
    icon: Users,
    title: 'No Applicants Yet',
    description:
      'Candidate matching results will appear when applicants apply for this job.',
    action: 'Refresh Results',
    actionIcon: RefreshCw,
  },

  filters: {
    icon: SearchX,
    title: 'No Matching Results',
    description:
      'No applicants match your current search or filters. Try changing your selection.',
    action: 'Reset Filters',
    actionIcon: RotateCcw,
  },
}

function MatchingEmptyState({
  type = 'applicants',
  onAction,
}) {
  const config =
    EMPTY_STATES[type] || EMPTY_STATES.applicants

  const Icon = config.icon
  const ActionIcon = config.actionIcon

  return (
    <section className="rcm-feedback-panel rcm-empty-panel">
      <div className="rcm-feedback-icon rcm-empty-icon">
        <Icon
          size={36}
          aria-hidden="true"
        />
      </div>

      <h2>{config.title}</h2>

      <p>{config.description}</p>

      {typeof onAction === 'function' && (
        <button
          type="button"
          className="rcm-feedback-button rcm-feedback-outline"
          onClick={onAction}
        >
          <ActionIcon
            size={17}
            aria-hidden="true"
          />

          {config.action}
        </button>
      )}
    </section>
  )
}

export default MatchingEmptyState