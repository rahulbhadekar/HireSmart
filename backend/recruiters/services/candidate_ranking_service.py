
from .candidate_data_service import (
    get_job_applications,
    extract_candidate_data,
)

from .job_requirements_service import (
    extract_job_requirements,
    validate_job_ownership,
)

from .match_explanation_service import (
    evaluate_candidate_with_explanation,
)


# ==========================================
# Configuration
# ==========================================

RANKING_VERSION = "1.0"


# ==========================================
# Build Individual Candidate Result
# ==========================================

def build_candidate_result(
    application,
    recruiter,
    job_requirements,
):

    candidate_data = extract_candidate_data(
        application,
        recruiter,
    )

    if application.job_id != job_requirements["job_id"]:

        raise ValueError(
            "Application and job requirements do not match."
        )

    privacy = candidate_data["privacy"]

    result = {

        "candidate_id":
            candidate_data["candidate_id"],

        "application_id":
            candidate_data["application_id"],

        "application_status":
            candidate_data["application_status"],

        "applied_at":
            candidate_data["applied_at"],

        "rank": None,

        "privacy": privacy,

        "overall_score": None,

        "available_evidence_score": None,

        "evidence_coverage": None,

        "manual_review_required": True,
    }

    if not privacy["profile_access_allowed"]:

        result.update({

            "evaluation_status":
                "ACCESS_RESTRICTED",

            "matching": None,

            "message": (
                "Professional evidence is unavailable "
                "for this applicant."
            ),
        })

        return result

    matching = evaluate_candidate_with_explanation(
        candidate_data,
        job_requirements,
    )

    scoring = matching["scoring"]

    result.update({

        "evaluation_status":
            scoring["evaluation_status"],

        "overall_score":
            scoring["overall_score"],

        "available_evidence_score":
            scoring["available_evidence_score"],

        "evidence_coverage":
            scoring["evidence_coverage"],

        "matching": matching,
    })

    return result


# ==========================================
# Evaluate Job Applicants
# ==========================================

def evaluate_job_applicants(
    job,
    recruiter,
    job_requirements,
):

    validate_job_ownership(
        job,
        recruiter,
    )

    if job_requirements["job_id"] != job.id:

        raise ValueError(
            "Job requirements do not match selected job."
        )

    applications = get_job_applications(
        job,
        recruiter,
    )

    return [

        build_candidate_result(
            application,
            recruiter,
            job_requirements,
        )

        for application in applications
    ]


# ==========================================
# Rank Complete Evaluations
# ==========================================

def rank_complete_evaluations(results):

    complete_results = [

        dict(result)

        for result in results

        if (
            result["evaluation_status"]
            == "COMPLETE_EVALUATION"

            and result["overall_score"]
            is not None
        )
    ]

    complete_results.sort(

        key=lambda result: (

            -result["overall_score"],

            result["application_id"],
        )
    )

    previous_score = None

    previous_rank = None

    for position, result in enumerate(
        complete_results,
        start=1,
    ):

        score = result["overall_score"]

        if score != previous_score:

            previous_rank = position

        result["rank"] = previous_rank

        previous_score = score

    return complete_results


# ==========================================
# Group Candidate Evaluations
# ==========================================

def group_candidate_results(results):

    groups = {

        "complete": rank_complete_evaluations(
            results
        ),

        "partial": [],

        "insufficient": [],

        "not_applicable": [],

        "restricted": [],
    }

    status_mapping = {

        "PARTIAL_EVALUATION":
            "partial",

        "INSUFFICIENT_DATA":
            "insufficient",

        "NO_APPLICABLE_COMPONENTS":
            "not_applicable",

        "ACCESS_RESTRICTED":
            "restricted",
    }

    for result in results:

        status = result["evaluation_status"]

        if status == "COMPLETE_EVALUATION":

            if result["overall_score"] is None:

                raise ValueError(
                    "Complete evaluation requires a score."
                )

            continue

        group_name = status_mapping.get(status)

        if group_name is None:

            raise ValueError(
                f"Unknown evaluation status: {status}"
            )

        unranked_result = dict(result)

        unranked_result["rank"] = None

        groups[group_name].append(
            unranked_result
        )

    for group_name in (

        "partial",

        "insufficient",

        "not_applicable",

        "restricted",
    ):

        groups[group_name].sort(

            key=lambda result:
                result["application_id"]
        )

    return groups


# ==========================================
# Generate Matching Statistics
# ==========================================

def generate_matching_statistics(groups):

    complete = groups["complete"]

    complete_scores = [

        result["overall_score"]

        for result in complete
    ]

    total_applicants = sum(

        len(results)

        for results in groups.values()
    )

    return {

        "total_applicants":
            total_applicants,

        "complete_evaluations":
            len(complete),

        "partial_evaluations":
            len(groups["partial"]),

        "insufficient_data":
            len(groups["insufficient"]),

        "not_applicable":
            len(groups["not_applicable"]),

        "restricted_profiles":
            len(groups["restricted"]),

        "ranked_candidates":
            len(complete),

        "unranked_candidates":
            total_applicants - len(complete),

        "average_complete_score": (

            round(
                sum(complete_scores)
                / len(complete_scores),
                2,
            )

            if complete_scores

            else None
        ),

        "highest_complete_score": (

            max(complete_scores)

            if complete_scores

            else None
        ),
    }


# ==========================================
# Complete Job Candidate Ranking Report
# ==========================================

def get_job_candidate_rankings(
    job,
    recruiter,
):

    validate_job_ownership(
        job,
        recruiter,
    )

    requirements = extract_job_requirements(
        job,
        recruiter,
    )

    results = evaluate_job_applicants(
        job,
        recruiter,
        requirements,
    )

    groups = group_candidate_results(
        results
    )

    statistics = generate_matching_statistics(
        groups
    )

    return {

        "ranking_version":
            RANKING_VERSION,

        "job_id":
            job.id,

        "job_title":
            job.title,

        "job_requirements":
            requirements,

        "statistics":
            statistics,

        "candidate_groups":
            groups,

        "manual_review_required":
            True,

        "disclaimer": (
            "Ranking reflects available evidence "
            "against configured job requirements. "
            "Incomplete and restricted evaluations "
            "are not ranked. "
            "No automated hiring decision is made."
        ),
    }


# ==========================================
# Individual Candidate Match Details
# ==========================================

def get_candidate_match_details(
    job,
    recruiter,
    candidate_id,
):

    validate_job_ownership(
        job,
        recruiter,
    )

    application = get_job_applications(

        job,

        recruiter,

    ).filter(

        candidate_id=candidate_id,

    ).first()

    if application is None:

        raise LookupError(
            "Applicant not found for this job."
        )

    requirements = extract_job_requirements(
        job,
        recruiter,
    )

    return build_candidate_result(
        application,
        recruiter,
        requirements,
    )
