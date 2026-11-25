
import {
  Users,
  SearchX,
  ListOrdered,
} from 'lucide-react'

import CandidateRankingCard from './CandidateRankingCard'


function CandidateRankingList({

  candidates = [],
  totalCandidates = 0,
  selectedCandidateId,
  onViewDetails,
  onResetFilters,

}) {

  const hasApplicants =
    totalCandidates > 0

  return (

    <section
      className="rcm-ranking-list-section"
      aria-labelledby="rcm-ranking-list-heading"
    >

      {/* Results Header */}

      <div className="rcm-ranking-list-header">

        <div className="rcm-ranking-list-heading">

          <div className="rcm-ranking-list-icon">

            <ListOrdered
              size={24}
              aria-hidden="true"
            />

          </div>

          <div>

            <h2 id="rcm-ranking-list-heading">

              Candidate Evaluations

            </h2>

            <p>
              Review available job-related evidence
            </p>

          </div>

        </div>

        <span className="rcm-ranking-result-count">

          {candidates.length}
          {' of '}
          {totalCandidates}
          {' applicants'}

        </span>

      </div>


      {/* Empty Results */}

      {candidates.length === 0 ? (

        <div className="rcm-state">

          {hasApplicants ? (

            <SearchX size={38} />

          ) : (

            <Users size={38} />

          )}

          <h2>

            {hasApplicants
              ? 'No matching results'
              : 'No applicants yet'}

          </h2>

          <p>

            {hasApplicants
              ? 'Try changing your search or evaluation filters.'
              : 'Candidate evaluations will appear when applications are available.'}

          </p>

          {hasApplicants && (

            <button
              type="button"
              onClick={onResetFilters}
            >

              Reset Filters

            </button>

          )}

        </div>

      ) : (

        <div className="rcm-ranking-grid">

          {candidates.map((candidate) => (

            <CandidateRankingCard
              key={candidate.application_id}
              candidate={candidate}
              selected={
                selectedCandidateId ===
                  candidate.candidate_id
              }
              onViewDetails={onViewDetails}
            />

          ))}

        </div>

      )}

    </section>

  )

}

export default CandidateRankingList
