
import api from '@/services/api'

// ==========================================
// Recruiter Dashboard API
// Step 253
// ==========================================

export async function getRecruiterDashboard({
  signal,
} = {}) {

  const response = await api.get(
    '/recruiters/dashboard/',
    { signal }
  )

  const dashboard = response.data

  if (
    !dashboard ||
    typeof dashboard !== 'object' ||
    Array.isArray(dashboard) ||
    !dashboard.recruiter ||
    !dashboard.statistics ||
    !dashboard.job_summary ||
    !dashboard.application_summary ||
    !Array.isArray(dashboard.recent_applications) ||
    !Array.isArray(dashboard.recent_jobs)
  ) {
    throw new Error(
      'Invalid recruiter dashboard response.'
    )
  }

  return dashboard
}
