
import {
  Search,
  ListFilter,
  ArrowDownUp,
  RotateCcw,
  ChevronDown,
  X,
} from 'lucide-react'


// ==========================================
// Evaluation Filter Options
// ==========================================

const EVALUATION_OPTIONS = [

  {
    value: 'all',
    label: 'All Evaluations',
  },

  {
    value: 'COMPLETE_EVALUATION',
    label: 'Complete Evaluation',
  },

  {
    value: 'PARTIAL_EVALUATION',
    label: 'Partial Evaluation',
  },

  {
    value: 'INSUFFICIENT_DATA',
    label: 'Insufficient Evidence',
  },

  {
    value: 'NO_APPLICABLE_COMPONENTS',
    label: 'Not Applicable',
  },

  {
    value: 'ACCESS_RESTRICTED',
    label: 'Access Restricted',
  },

]


// ==========================================
// Sorting Options
// ==========================================

const SORT_OPTIONS = [

  {
    value: 'rank',
    label: 'Candidate Rank',
  },

  {
    value: 'newest',
    label: 'Newest Applications',
  },

  {
    value: 'oldest',
    label: 'Oldest Applications',
  },

]


// ==========================================
// Reusable Filter Select
// ==========================================

function FilterSelect({

  id,
  label,
  icon: Icon,
  value,
  options,
  onChange,

}) {

  return (

    <div className="rcm-filter-field">

      <label htmlFor={id}>
        {label}
      </label>

      <div className="rcm-filter-select-wrapper">

        <Icon
          size={18}
          className="rcm-filter-leading-icon"
          aria-hidden="true"
        />

        <select
          id={id}
          value={value}
          onChange={(event) =>
            onChange(event.target.value)
          }
        >

          {options.map((option) => (

            <option
              key={option.value}
              value={option.value}
            >

              {option.label}

            </option>

          ))}

        </select>

        <ChevronDown
          size={17}
          className="rcm-filter-chevron"
          aria-hidden="true"
        />

      </div>

    </div>

  )

}


// ==========================================
// Main Matching Filters Component
// ==========================================

function MatchingFilters({

  searchQuery = '',
  evaluationFilter = 'all',
  sortBy = 'rank',

  totalCandidates = 0,
  filteredCount = 0,

  onSearchChange,
  onEvaluationChange,
  onSortChange,
  onReset,

}) {

  const activeFilterCount =

    Number(searchQuery.trim().length > 0) +

    Number(evaluationFilter !== 'all') +

    Number(sortBy !== 'rank')


  const hasActiveFilters =
    activeFilterCount > 0


  const selectedEvaluationLabel =
    EVALUATION_OPTIONS.find(
      (option) =>
        option.value === evaluationFilter
    )?.label


  const selectedSortLabel =
    SORT_OPTIONS.find(
      (option) =>
        option.value === sortBy
    )?.label


  return (

    <section
      className="rcm-matching-filters"
      aria-labelledby="rcm-filters-heading"
    >

      {/* Filter Header */}

      <div className="rcm-filters-header">

        <div className="rcm-filters-heading">

          <div className="rcm-filters-icon">

            <ListFilter
              size={24}
              aria-hidden="true"
            />

          </div>

          <div>

            <h2 id="rcm-filters-heading">

              Search &amp; Filter Candidates

            </h2>

            <p>

              Find and organize candidate evaluations

            </p>

          </div>

        </div>

        {hasActiveFilters && (

          <span className="rcm-active-filter-count">

            {activeFilterCount}
            {' active '}
            {activeFilterCount === 1
              ? 'filter'
              : 'filters'}

          </span>

        )}

      </div>


      {/* Search and Filter Controls */}

      <div className="rcm-filter-controls">

        {/* Candidate Search */}

        <div className="rcm-filter-field">

          <label htmlFor="rcm-candidate-search">

            Search Candidates

          </label>

          <div className="rcm-filter-search-wrapper">

            <Search
              size={19}
              className="rcm-filter-leading-icon"
              aria-hidden="true"
            />

            <input
              id="rcm-candidate-search"
              type="search"
              value={searchQuery}
              placeholder="Candidate or application ID..."
              autoComplete="off"
              maxLength={100}
              onChange={(event) =>
                onSearchChange(event.target.value)
              }
            />

            {searchQuery.length > 0 && (

              <button
                type="button"
                className="rcm-clear-search"
                onClick={() =>
                  onSearchChange('')
                }
                aria-label="Clear candidate search"
              >

                <X size={17} />

              </button>

            )}

          </div>

        </div>


        {/* Evaluation Status Filter */}

        <FilterSelect
          id="rcm-evaluation-filter"
          label="Evaluation Status"
          icon={ListFilter}
          value={evaluationFilter}
          options={EVALUATION_OPTIONS}
          onChange={onEvaluationChange}
        />


        {/* Candidate Sorting */}

        <FilterSelect
          id="rcm-sort-filter"
          label="Sort By"
          icon={ArrowDownUp}
          value={sortBy}
          options={SORT_OPTIONS}
          onChange={onSortChange}
        />

      </div>


      {/* Active Filter Tags */}

      {hasActiveFilters && (

        <div className="rcm-active-filters">

          {searchQuery.trim() && (

            <button
              type="button"
              className="rcm-active-filter-tag"
              onClick={() => onSearchChange('')}
              aria-label="Remove search filter"
            >

              <span>
                Search: {searchQuery.trim()}
              </span>

              <X size={13} />

            </button>

          )}

          {evaluationFilter !== 'all' && (

            <button
              type="button"
              className="rcm-active-filter-tag"
              onClick={() =>
                onEvaluationChange('all')
              }
              aria-label="Remove evaluation filter"
            >

              <span>
                {selectedEvaluationLabel}
              </span>

              <X size={13} />

            </button>

          )}

          {sortBy !== 'rank' && (

            <button
              type="button"
              className="rcm-active-filter-tag"
              onClick={() => onSortChange('rank')}
              aria-label="Reset sorting"
            >

              <span>
                {selectedSortLabel}
              </span>

              <X size={13} />

            </button>

          )}

        </div>

      )}


      {/* Filter Footer */}

      <div className="rcm-filters-footer">

        <p
          className="rcm-filter-result-count"
          role="status"
          aria-live="polite"
        >

          Showing
          {' '}

          <strong>{filteredCount}</strong>

          {' '}of{' '}

          <strong>{totalCandidates}</strong>

          {' '}

          {totalCandidates === 1
            ? 'applicant'
            : 'applicants'}

        </p>

        <button
          type="button"
          className="rcm-reset-filters"
          onClick={onReset}
          disabled={!hasActiveFilters}
        >

          <RotateCcw
            size={16}
            aria-hidden="true"
          />

          Reset Filters

        </button>

      </div>

    </section>

  )

}

export default MatchingFilters
