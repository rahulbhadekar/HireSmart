
import { publicApi } from '@/services/api'


// Fetch all publicly available jobs
export async function getJobs({ signal } = {}) {
  const response = await publicApi.get('/jobs/', {
    signal,
  })

  if (!Array.isArray(response.data)) {
    throw new Error('Invalid jobs API response.')
  }

  return response.data
}


// Fetch latest active jobs for the homepage
export async function getLatestJobs({
  limit = 6,
  signal,
} = {}) {

  const jobs = await getJobs({ signal })

  return jobs
    .filter((job) => job.status === 'ACTIVE')
    .sort(
      (first, second) =>
        new Date(second.created_at).getTime() -
        new Date(first.created_at).getTime()
    )
    .slice(0, limit)
}



 // Fetch active jobs for candidate job match analysis
export async function getActiveJobs({ signal } = {}) {
  const jobs = await getJobs({ signal })

  return jobs.filter(
    (job) => String(job.status).toUpperCase() === 'ACTIVE'
  )
}
