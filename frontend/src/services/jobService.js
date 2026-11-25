import { publicApi } from '@/services/api'


const PUBLIC_JOBS_ENDPOINT = '/jobs/public/'


// ==========================================
// Validate Job
// ==========================================

function validateJob(job) {
  if (
    !job ||
    typeof job !== 'object' ||
    !Number.isSafeInteger(job.id) ||
    job.id <= 0 ||
    typeof job.title !== 'string' ||
    job.status !== 'ACTIVE'
  ) {
    throw new Error('Invalid job API response.')
  }

  return job
}


// ==========================================
// Search and Filter Public Jobs
// ==========================================

export async function searchJobs({
  search = '',
  location = '',
  jobType = '',
  workMode = '',
  minSalary = '',
  maxSalary = '',
  experience = '',
  sort = 'latest',
  page = 1,
  pageSize = 9,
  signal,
} = {}) {

  const params = {
    page,
    page_size: pageSize,
    sort,
  }

  if (search.trim()) {
    params.search = search.trim()
  }

  if (location.trim()) {
    params.location = location.trim()
  }

  if (jobType) {
    params.job_type = jobType
  }

  if (workMode) {
    params.work_mode = workMode
  }

  if (minSalary !== '') {
    params.min_salary = minSalary
  }

  if (maxSalary !== '') {
    params.max_salary = maxSalary
  }

  if (experience !== '') {
    params.experience = experience
  }

  const response = await publicApi.get(
    PUBLIC_JOBS_ENDPOINT,
    {
      params,
      signal,
    }
  )

  const data = response.data

  if (
    !data ||
    !Number.isSafeInteger(data.count) ||
    data.count < 0 ||
    !Array.isArray(data.results)
  ) {
    throw new Error(
      'Invalid public jobs response.'
    )
  }

  return {
    count: data.count,
    next: data.next,
    previous: data.previous,
    results: data.results.map(validateJob),
  }
}


// ==========================================
// Get Public Job Details
// ==========================================

export async function getJobDetails(
  jobId,
  { signal } = {}
) {

  const id = Number(jobId)

  if (
    !Number.isSafeInteger(id) ||
    id <= 0
  ) {
    throw new Error('Invalid job ID.')
  }

  const response = await publicApi.get(
    `${PUBLIC_JOBS_ENDPOINT}${id}/`,
    { signal }
  )

  const job = validateJob(response.data)

  if (job.id !== id) {
    throw new Error('Unexpected job response.')
  }

  return job
}


// ==========================================
// Existing Jobs Service Compatibility
// ==========================================

export async function getJobs({
  signal,
} = {}) {

  const jobs = []

  let page = 1

  while (true) {

    const data = await searchJobs({
      page,
      pageSize: 30,
      signal,
    })

    jobs.push(...data.results)

    if (!data.next) {
      break
    }

    page += 1
  }

  return jobs
}


// ==========================================
// Latest Homepage Jobs
// ==========================================

export async function getLatestJobs({
  limit = 6,
  signal,
} = {}) {

  if (
    !Number.isSafeInteger(limit) ||
    limit < 0
  ) {
    throw new Error('Invalid job limit.')
  }

  if (limit === 0) {
    return []
  }

  if (limit > 30) {

    const jobs = await getJobs({ signal })

    return jobs.slice(0, limit)
  }

  const data = await searchJobs({
    sort: 'latest',
    pageSize: limit,
    signal,
  })

  return data.results.slice(0, limit)
}


// ==========================================
// Active Jobs for Candidate Matching
// ==========================================

export async function getActiveJobs({
  signal,
} = {}) {

  return getJobs({ signal })
}