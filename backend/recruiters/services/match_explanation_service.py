
from .candidate_scoring_service import (
    evaluate_candidate_match,
)

from .skill_gap_analysis_service import (
    analyze_candidate_skill_gaps,
)


# ==========================================
# Configuration
# ==========================================

EXPLANATION_VERSION = "1.0"


# ==========================================
# Format Score
# ==========================================

def format_score(score):

    if score is None:
        return "N/A"

    return f"{score:.2f}%"


# ==========================================
# Format Skill Names
# ==========================================

def format_skill_names(skills):

    if not skills:
        return ""

    if len(skills) == 1:
        return skills[0]

    return (
        ", ".join(skills[:-1])
        + " and "
        + skills[-1]
    )


# ==========================================
# Generate Detected Strengths
# ==========================================

def generate_strengths(skill_gap_result):

    strengths = []

    categories = [
        ("required_skills", "Required"),
        ("optional_skills", "Optional"),
        ("additional_skills", "Additional"),
    ]

    for key, label in categories:

        category = skill_gap_result[key]

        matched = category["matched_skills"]

        if matched:

            strengths.append({

                "type": key.upper(),

                "message": (
                    f"{label} skills detected: "
                    f"{format_skill_names(matched)}."
                ),

                "skills": matched,
            })

    required = skill_gap_result[
        "required_skills"
    ]

    if (
        required["total_skills"] > 0
        and required["coverage"] == 100
    ):

        strengths.append({

            "type": "REQUIRED_SKILL_COVERAGE",

            "message": (
                "Evidence was detected for all "
                "configured required skills."
            ),

            "skills": required[
                "matched_skills"
            ],
        })

    return strengths


# ==========================================
# Generate Skill Review Areas
# ==========================================

def generate_skill_review_areas(
    skill_gap_result,
):

    review_areas = []

    for item in skill_gap_result[
        "review_items"
    ]:

        skill = item["skill"]

        if item["status"] == "UNCONFIRMED":

            message = (
                f"{skill}: insufficient "
                "candidate skill information."
            )

        else:

            message = (
                f"{skill} was not detected "
                "in available evidence. "
                "Verify during manual review."
            )

        review_areas.append({

            "type": "SKILL_VERIFICATION",

            "skill": skill,

            "category": item["category"],

            "priority": item["priority"],

            "status": item["status"],

            "message": message,
        })

    return review_areas


# ==========================================
# Generate Missing Information
# ==========================================

def generate_missing_information(
    scoring_result,
):

    missing_information = []

    messages = {

        "skills": (
            "Candidate skill information "
            "is insufficient."
        ),

        "experience": (
            "Professional experience "
            "information is unavailable."
        ),

        "text_similarity": (
            "Technical text information "
            "is insufficient."
        ),
    }

    for component in scoring_result[
        "missing_components"
    ]:

        missing_information.append({

            "component": component,

            "message": messages.get(

                component,

                f"{component} information "
                "is unavailable.",
            ),
        })

    return missing_information


# ==========================================
# Generate Experience Explanation
# ==========================================

def generate_experience_explanation(
    scoring_result,
):

    component = next(

        (
            item

            for item in scoring_result[
                "components"
            ]

            if item["name"] == "experience"
        ),

        None,
    )

    if component is None:

        return (
            "Experience evaluation "
            "is unavailable."
        )

    status = component["status"]

    score = component["score"]

    if status == "NOT_APPLICABLE":

        return (
            "No applicable minimum experience "
            "requirement was configured."
        )

    if status == "INSUFFICIENT_DATA":

        return (
            "Experience information is "
            "unavailable. Missing information "
            "has not been treated as zero."
        )

    if status != "AVAILABLE":

        return (
            "Experience is not included "
            "in the overall score."
        )

    if score == 100:

        return (
            "The recorded experience satisfies "
            "the configured minimum experience "
            "requirement."
        )

    return (
        "Recorded experience is below the "
        "configured minimum requirement. "
        "Verify the experience details "
        "during manual review."
    )


# ==========================================
# Generate Text Similarity Explanation
# ==========================================

def generate_text_explanation(
    scoring_result,
):

    component = next(

        (
            item

            for item in scoring_result[
                "components"
            ]

            if item["name"] == "text_similarity"
        ),

        None,
    )

    if component is None:

        return (
            "Technical text similarity "
            "is unavailable."
        )

    score = component["score"]

    if score is None:

        return (
            "Insufficient technical text "
            "information for similarity analysis."
        )

    formatted = format_score(score)

    if component["status"] == "INFORMATIONAL_ONLY":

        return (

            f"Technical text similarity is "
            f"{formatted}. "

            "This metric is informational only "
            "and does not affect the overall score."
        )

    return (

        f"Technical text similarity is "
        f"{formatted}. "

        "This measures technical term overlap, "
        "not candidate ability or job performance."
    )


# ==========================================
# Generate Score Explanation
# ==========================================

def generate_score_explanation(
    scoring_result,
):

    status = scoring_result[
        "evaluation_status"
    ]

    overall_score = scoring_result[
        "overall_score"
    ]

    evidence_score = scoring_result[
        "available_evidence_score"
    ]

    coverage = scoring_result[
        "evidence_coverage"
    ]

    if status == "COMPLETE_EVALUATION":

        return (

            f"The overall match score is "
            f"{format_score(overall_score)}. "

            "All enabled and applicable scoring "
            "components have available evidence."
        )

    if status == "PARTIAL_EVALUATION":

        return (

            "The overall match score is unavailable "
            "because some applicable information "
            "is missing. "

            f"The available evidence score is "
            f"{format_score(evidence_score)} "

            f"with {format_score(coverage)} "
            "evidence coverage."
        )

    if status == "NO_APPLICABLE_COMPONENTS":

        return (
            "No applicable scoring components "
            "were configured for this evaluation."
        )

    return (
        "Insufficient information to calculate "
        "a meaningful match score."
    )


# ==========================================
# Generate Evaluation Summary
# ==========================================

def generate_evaluation_summary(
    scoring_result,
    skill_gap_result,
):

    summary = skill_gap_result["summary"]

    matched = summary["total_matched_skills"]

    total = summary["total_job_skills"]

    status = scoring_result[
        "evaluation_status"
    ]

    if total == 0:

        skill_message = (
            "No technical skill requirements "
            "were configured or detected."
        )

    elif (
        skill_gap_result["evaluation_status"]
        == "INSUFFICIENT_DATA"
    ):

        skill_message = (
            "Candidate skill information "
            "is insufficient."
        )

    else:

        skill_message = (

            f"Evidence was detected for "
            f"{matched} of {total} "

            "technical skills associated "
            "with this job."
        )

    status_messages = {

        "COMPLETE_EVALUATION": (
            "All applicable scoring components "
            "have available information."
        ),

        "PARTIAL_EVALUATION": (
            "The overall evaluation remains "
            "incomplete because some information "
            "is unavailable."
        ),

        "INSUFFICIENT_DATA": (
            "Additional evidence is required "
            "before completing the evaluation."
        ),

        "NO_APPLICABLE_COMPONENTS": (
            "No applicable scoring components "
            "are available."
        ),
    }

    return (

        skill_message

        + " "

        + status_messages.get(
            status,
            "Manual verification is required.",
        )
    )


# ==========================================
# Build Explainable Matching Result
# ==========================================

def generate_match_explanation(
    matching_result,
    skill_gap_result,
):

    scoring_result = matching_result[
        "scoring"
    ]

    # Ensure both results belong to the
    # same candidate and job.

    for field in (
        "candidate_id",
        "job_id",
    ):

        if (
            matching_result.get(field)
            != skill_gap_result.get(field)
        ):

            raise ValueError(
                f"Inconsistent {field} "
                "in explanation results."
            )

    return {

        "candidate_id": matching_result.get(
            "candidate_id"
        ),

        "job_id": matching_result.get(
            "job_id"
        ),

        "explanation_version":
            EXPLANATION_VERSION,

        "explanation_type":
            "RULE_BASED",

        "evaluation_status":
            scoring_result["evaluation_status"],

        "summary": generate_evaluation_summary(
            scoring_result,
            skill_gap_result,
        ),

        "strengths": generate_strengths(
            skill_gap_result
        ),

        "review_areas": generate_skill_review_areas(
            skill_gap_result
        ),

        "missing_information":
            generate_missing_information(
                scoring_result
            ),

        "experience_explanation":
            generate_experience_explanation(
                scoring_result
            ),

        "text_explanation":
            generate_text_explanation(
                scoring_result
            ),

        "score_explanation":
            generate_score_explanation(
                scoring_result
            ),

        "manual_review_required": True,

        "disclaimer": (
            "This evaluation is based on "
            "available job-related evidence. "
            "Detected skills do not establish "
            "verified proficiency. "
            "Scores are not predictions of "
            "job performance. "
            "No automated hiring decision "
            "has been made."
        ),
    }


# ==========================================
# Complete Explainable Candidate Evaluation
# ==========================================

def evaluate_candidate_with_explanation(
    candidate_data,
    job_requirements,
):

    matching_result = evaluate_candidate_match(
        candidate_data,
        job_requirements,
        include_text_similarity=False,
    )

    skill_gap_result = (
        analyze_candidate_skill_gaps(
            candidate_data,
            job_requirements,
        )
    )

    explanation = generate_match_explanation(
        matching_result,
        skill_gap_result,
    )

    return {

        **matching_result,

        "skill_gap_analysis":
            skill_gap_result,

        "explanation":
            explanation,
    }
