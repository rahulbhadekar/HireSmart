import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import {
  Search,
  MapPin,
  BriefcaseBusiness,
  Building2,
  SlidersHorizontal,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  SearchX,
  AlertCircle,
  Sparkles,
  Globe,
  IndianRupee,
} from 'lucide-react'

import { searchJobs } from '@/services/jobService'

const INITIAL_FILTERS = {
  search: '',
  location: '',
  jobType: '',
  workMode: '',
  minSalary: '',
  maxSalary: '',
  experience: '',
  sort: 'latest',
}

const PAGE_SIZE = 9

const INPUT_CLASS =
  'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100'

const BUTTON_CLASS =
  'inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50'

function formatSalary(min, max) {
  const format = (value) =>
    new Intl.NumberFormat('en-IN').format(value)

  if (min != null && max != null) {
    return `₹${format(min)} - ₹${format(max)}`
  }

  if (min != null) return `From ₹${format(min)}`
  if (max != null) return `Up to ₹${format(max)}`

  return 'Not disclosed'
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-semibold text-slate-700">
        {label}
      </span>

      <select
        className={INPUT_CLASS}
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
      >
        {options.map(([optionValue, text]) => (
          <option
            key={optionValue}
            value={optionValue}
          >
            {text}
          </option>
        ))}
      </select>
    </label>
  )
}

function JobListingCard({ job }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg">

      <div className="flex items-start gap-4">

        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-violet-100 text-violet-600">

          {job.company_logo ? (
            <img
              src={job.company_logo}
              alt={job.company_name}
              className="h-full w-full object-contain"
            />
          ) : (
            <Building2 size={26} />
          )}

        </div>

        <div className="min-w-0 flex-1">

          <Link
            to={`/jobs/${job.id}`}
            className="text-lg font-bold text-slate-900 transition hover:text-violet-600"
          >
            {job.title}
          </Link>

          <p className="mt-1 text-sm text-slate-500">
            {job.company_name}
          </p>

          <p className="mt-1 text-xs text-slate-400">
            {job.company_industry}
          </p>

        </div>

      </div>

      <div className="mt-5 flex flex-wrap gap-2">

        <span className="rounded-lg bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
          {job.work_mode_display || job.work_mode}
        </span>

        <span className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
          {job.job_type_display || job.job_type}
        </span>

      </div>

      <div className="mt-5 space-y-3 text-sm text-slate-600">

        <div className="flex items-center gap-2">
          <MapPin size={16} />
          {job.location || 'Location not specified'}
        </div>

        <div className="flex items-center gap-2">
          <BriefcaseBusiness size={16} />

          {job.max_experience != null
            ? `${job.min_experience} - ${job.max_experience} years`
            : `${job.min_experience}+ years`}

        </div>

        <div className="flex items-center gap-2">
          <IndianRupee size={16} />

          {formatSalary(
            job.min_salary,
            job.max_salary
          )}

        </div>

      </div>

      <p className="mt-5 line-clamp-3 text-sm leading-6 text-slate-500">
        {job.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">

        {(job.job_skills || [])
          .slice(0, 5)
          .map((skill) => (
            <span
              key={skill.id}
              className="rounded-lg bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700"
            >
              {skill.skill_name}
            </span>
          ))}

      </div>

      <div className="mt-auto pt-5">

        <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-4">

          <span className="text-xs text-slate-400">
            {new Date(
              job.created_at
            ).toLocaleDateString('en-IN')}
          </span>

          <Link
            to={`/jobs/${job.id}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-violet-600 hover:text-violet-800"
          >
            View Details
            <ArrowRight size={16} />
          </Link>

        </div>

      </div>

    </article>
  )
}

function LoadingCards() {
  return (
    <div className="grid gap-5 md:grid-cols-2">

      {Array.from({ length: 6 }, (_, index) => (
        <div
          key={index}
          className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6"
        >

          <div className="flex gap-4">
            <div className="h-14 w-14 rounded-xl bg-slate-200" />

            <div className="flex-1 space-y-3">
              <div className="h-5 w-3/4 rounded bg-slate-200" />
              <div className="h-4 w-1/2 rounded bg-slate-100" />
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div className="h-4 w-2/3 rounded bg-slate-100" />
            <div className="h-4 w-1/2 rounded bg-slate-100" />
            <div className="h-16 rounded-xl bg-slate-100" />
            <div className="h-10 rounded-xl bg-slate-200" />
          </div>

        </div>
      ))}

    </div>
  )
}

export default function FindJobsPage() {
  const [draft, setDraft] = useState({
    ...INITIAL_FILTERS,
  })

  const [query, setQuery] = useState({
    ...INITIAL_FILTERS,
  })

  const [page, setPage] = useState(1)

  const [result, setResult] = useState({
    count: 0,
    results: [],
    next: null,
    previous: null,
  })

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [validationError, setValidationError] =
    useState('')

  const [refreshKey, setRefreshKey] = useState(0)

  const [showFilters, setShowFilters] =
    useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function loadJobs() {
      setLoading(true)
      setError('')

      try {
        const data = await searchJobs({
          ...query,
          page,
          pageSize: PAGE_SIZE,
          signal: controller.signal,
        })

        if (!controller.signal.aborted) {
          setResult(data)
        }
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setResult({
            count: 0,
            results: [],
            next: null,
            previous: null,
          })

          if (
            requestError.response?.status === 404 &&
            page > 1
          ) {
            setPage(1)
          } else {
            setError(
              'Unable to load jobs. Please try again.'
            )
          }
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadJobs()

    return () => controller.abort()

  }, [query, page, refreshKey])

  function updateFilter(key, value) {
    setDraft((previous) => ({
      ...previous,
      [key]: value,
    }))
  }

  function handleSearch(event) {
    event?.preventDefault()

    setValidationError('')

    if (
      draft.minSalary !== '' &&
      draft.maxSalary !== '' &&
      Number(draft.minSalary) >
        Number(draft.maxSalary)
    ) {
      setValidationError(
        'Maximum salary must be greater than or equal to minimum salary.'
      )
      return
    }

    for (const key of [
      'minSalary',
      'maxSalary',
      'experience',
    ]) {
      if (draft[key] === '') continue

      const value = Number(draft[key])

      const max =
        key === 'experience' ? 100 : 2147483647

      if (
        !Number.isInteger(value) ||
        value < 0 ||
        value > max
      ) {
        setValidationError(
          'Please enter valid salary and experience values.'
        )
        return
      }
    }

    setPage(1)
    setLoading(true)
    setQuery({ ...draft })
    setShowFilters(false)
  }

  function resetFilters() {
    setDraft({ ...INITIAL_FILTERS })
    setQuery({ ...INITIAL_FILTERS })
    setValidationError('')
    setPage(1)
    setLoading(true)
  }

  function changeSort(value) {
    updateFilter('sort', value)

    setPage(1)
    setLoading(true)

    setQuery((previous) => ({
      ...previous,
      sort: value,
    }))
  }

  const totalPages = Math.max(
    1,
    Math.ceil(result.count / PAGE_SIZE)
  )

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Hero */}

      <section className="relative overflow-hidden bg-gradient-to-br from-violet-950 via-violet-800 to-indigo-700 px-4 py-16 text-white md:py-24">

        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-purple-400/20 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest">

            <Sparkles size={15} />
            Discover your next opportunity

          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight md:text-6xl">
            Find a job that fits
            <span className="block text-violet-200">
              your future.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-violet-100 md:text-lg">
            Explore career opportunities, discover
            companies and find roles that match your
            skills and ambitions.
          </p>

          <form
            onSubmit={handleSearch}
            className="mx-auto mt-9 grid max-w-4xl gap-3 rounded-2xl bg-white p-3 text-slate-800 shadow-2xl md:grid-cols-[1.4fr_1fr_auto]"
          >

            <label className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3">

              <Search
                size={21}
                className="shrink-0 text-violet-500"
              />

              <input
                aria-label="Job title or skill"
                value={draft.search}
                maxLength={150}
                onChange={(event) =>
                  updateFilter(
                    'search',
                    event.target.value
                  )
                }
                placeholder="Job title, company or skill"
                className="w-full bg-transparent text-sm outline-none"
              />

            </label>

            <label className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3">

              <MapPin
                size={21}
                className="shrink-0 text-violet-500"
              />

              <input
                aria-label="Location"
                value={draft.location}
                maxLength={150}
                onChange={(event) =>
                  updateFilter(
                    'location',
                    event.target.value
                  )
                }
                placeholder="City or location"
                className="w-full bg-transparent text-sm outline-none"
              />

            </label>

            <button
              type="submit"
              className={BUTTON_CLASS}
            >
              <Search size={18} />
              Search Jobs
            </button>

          </form>

          <div className="mt-6 flex flex-wrap justify-center gap-3">

            {[
              'Java',
              'Python',
              'React',
              'Django',
              'SQL',
            ].map((skill) => (
              <button
                key={skill}
                type="button"
                onClick={() => {
                  const next = {
                    ...INITIAL_FILTERS,
                    search: skill,
                  }

                  setDraft(next)
                  setQuery(next)
                  setPage(1)
                  setLoading(true)
                  setValidationError('')
                }}
                className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs transition hover:bg-white/20"
              >
                {skill}
              </button>
            ))}

          </div>

        </div>

      </section>

      {/* Jobs and Filters */}

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

          <div>

            <h2 className="text-2xl font-bold text-slate-900">
              Explore Opportunities
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Discover your next career move.
            </p>

          </div>

          <button
            type="button"
            onClick={() =>
              setShowFilters(!showFilters)
            }
            aria-expanded={showFilters}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold lg:hidden"
          >
            <SlidersHorizontal size={18} />
            Filters
          </button>

        </div>

        <div className="grid items-start gap-7 lg:grid-cols-[270px_minmax(0,1fr)]">

          {/* Sidebar */}

          <aside
            className={`${
              showFilters ? 'block' : 'hidden'
            } rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:block`}
          >

            <div className="flex items-center justify-between">

              <h3 className="flex items-center gap-2 font-bold text-slate-900">
                <SlidersHorizontal size={18} />
                Filters
              </h3>

              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-semibold text-violet-600"
              >
                Clear all
              </button>

            </div>

            <form
              onSubmit={handleSearch}
              className="mt-6 space-y-5"
            >

              <FilterSelect
                label="Job Type"
                value={draft.jobType}
                onChange={(value) =>
                  updateFilter('jobType', value)
                }
                options={[
                  ['', 'All job types'],
                  ['FULL_TIME', 'Full Time'],
                  ['PART_TIME', 'Part Time'],
                  ['INTERNSHIP', 'Internship'],
                  ['CONTRACT', 'Contract'],
                ]}
              />

              <FilterSelect
                label="Work Mode"
                value={draft.workMode}
                onChange={(value) =>
                  updateFilter('workMode', value)
                }
                options={[
                  ['', 'All work modes'],
                  ['REMOTE', 'Remote'],
                  ['ONSITE', 'On-site'],
                  ['HYBRID', 'Hybrid'],
                ]}
              />

              <div className="space-y-3 border-t border-slate-100 pt-5">

                <h4 className="text-sm font-semibold text-slate-700">
                  Salary Range (₹)
                </h4>

                <input
                  type="number"
                  min="0"
                  step="1"
                  max="2147483647"
                  aria-label="Minimum salary"
                  placeholder="Minimum salary"
                  value={draft.minSalary}
                  onChange={(event) =>
                    updateFilter(
                      'minSalary',
                      event.target.value
                    )
                  }
                  className={INPUT_CLASS}
                />

                <input
                  type="number"
                  min="0"
                  step="1"
                  max="2147483647"
                  aria-label="Maximum salary"
                  placeholder="Maximum salary"
                  value={draft.maxSalary}
                  onChange={(event) =>
                    updateFilter(
                      'maxSalary',
                      event.target.value
                    )
                  }
                  className={INPUT_CLASS}
                />

              </div>

              <FilterSelect
                label="Your Experience"
                value={draft.experience}
                onChange={(value) =>
                  updateFilter('experience', value)
                }
                options={[
                  ['', 'Any experience'],
                  ['0', 'Fresher'],
                  ...Array.from(
                    { length: 15 },
                    (_, index) => [
                      String(index + 1),
                      `${index + 1} years`,
                    ]
                  ),
                ]}
              />

              {validationError && (
                <p
                  role="alert"
                  className="rounded-xl bg-red-50 p-3 text-xs text-red-600"
                >
                  {validationError}
                </p>
              )}

              <button
                type="submit"
                className={`${BUTTON_CLASS} w-full`}
              >
                Apply Filters
              </button>

            </form>

          </aside>

          {/* Results */}

          <div className="min-w-0">

            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4">

              <p className="text-sm text-slate-600">

                {loading ? (
                  'Searching opportunities...'
                ) : (
                  <>
                    <strong className="text-slate-900">
                      {result.count}
                    </strong>{' '}
                    jobs found
                  </>
                )}

              </p>

              <div className="flex items-center gap-2">

                <select
                  aria-label="Sort jobs"
                  value={query.sort}
                  onChange={(event) =>
                    changeSort(event.target.value)
                  }
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none"
                >

                  <option value="latest">
                    Most Recent
                  </option>

                  <option value="oldest">
                    Oldest First
                  </option>

                  <option value="salary_high">
                    Highest Salary
                  </option>

                  <option value="salary_low">
                    Lowest Salary
                  </option>

                  <option value="experience_low">
                    Least Experience
                  </option>

                </select>

                <button
                  type="button"
                  aria-label="Refresh jobs"
                  disabled={loading}
                  onClick={() =>
                    setRefreshKey(
                      (previous) => previous + 1
                    )
                  }
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-violet-50 disabled:opacity-50"
                >
                  <RefreshCw
                    size={18}
                    className={
                      loading ? 'animate-spin' : ''
                    }
                  />
                </button>

              </div>

            </div>

            {validationError && (
              <p
                role="alert"
                className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-600"
              >
                {validationError}
              </p>
            )}

            {loading ? (

              <LoadingCards />

            ) : error ? (

              <div className="rounded-2xl border border-red-100 bg-white p-12 text-center">

                <AlertCircle
                  size={44}
                  className="mx-auto text-red-500"
                />

                <h3 className="mt-4 text-xl font-bold">
                  Something went wrong
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  {error}
                </p>

                <button
                  onClick={() =>
                    setRefreshKey(
                      (previous) => previous + 1
                    )
                  }
                  className={`${BUTTON_CLASS} mt-5`}
                >
                  Try Again
                </button>

              </div>

            ) : result.results.length === 0 ? (

              <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">

                <SearchX
                  size={50}
                  className="mx-auto text-violet-400"
                />

                <h3 className="mt-5 text-xl font-bold">
                  No jobs found
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Try different keywords or remove
                  some filters.
                </p>

                <button
                  onClick={resetFilters}
                  className={`${BUTTON_CLASS} mt-6`}
                >
                  Reset Filters
                </button>

              </div>

            ) : (

              <>

                <div className="grid gap-5 md:grid-cols-2">

                  {result.results.map((job) => (
                    <JobListingCard
                      key={job.id}
                      job={job}
                    />
                  ))}

                </div>

                <div className="mt-8 flex items-center justify-center gap-4">

                  <button
                    disabled={!result.previous}
                    onClick={() => {
                      setLoading(true)
                      setPage((previous) =>
                        Math.max(1, previous - 1)
                      )
                    }}
                    className="rounded-xl border border-slate-200 bg-white p-3 disabled:opacity-40"
                    aria-label="Previous page"
                  >
                    <ChevronLeft size={20} />
                  </button>

                  <span className="text-sm font-medium text-slate-600">
                    Page {page} of {totalPages}
                  </span>

                  <button
                    disabled={!result.next}
                    onClick={() => {
                      setLoading(true)
                      setPage(
                        (previous) => previous + 1
                      )
                    }}
                    className="rounded-xl border border-slate-200 bg-white p-3 disabled:opacity-40"
                    aria-label="Next page"
                  >
                    <ChevronRight size={20} />
                  </button>

                </div>

              </>

            )}

          </div>

        </div>

        <div className="mt-12 flex items-center justify-center gap-2 text-sm text-slate-400">
          <Globe size={16} />
          Discover opportunities with HireSmart
        </div>

      </section>

    </div>
  )
}