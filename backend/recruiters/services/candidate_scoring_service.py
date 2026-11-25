
import math

from .candidate_matching_service import (
    match_candidate_skills,
)

from .experience_matching_service import (
    match_candidate_experience,
)

from .text_similarity_service import (
    match_candidate_text,
)


# ==========================================
# Scoring Configuration
# ==========================================

SCORING_VERSION = "1.0"

SKILL_WEIGHT = 70.0

EXPERIENCE_WEIGHT = 20.0

TEXT_SIMILARITY_WEIGHT = 10.0


# ==========================================
# Validate Component Score
# ==========================================

def validate_component_score(value):

    if value is None:
        return None

    if isinstance(value, bool):

        raise ValueError(
            "Boolean scores are not allowed."
        )

    try:

        score = float(value)

    except (
        TypeError,
        ValueError,
        OverflowError,
    ):

        raise ValueError(
            "Score must be a valid number."
        )

    if not math.isfinite(score):

        raise ValueError(
            "Score must be finite."
        )

    if not 0 <= score <= 100:

        raise ValueError(
            "Score must be between 0 and 100."
        )

    return score


# ==========================================
# Build Scoring Component
# ==========================================

def build_scoring_component(
    name,
    score,
    weight,
    applicable=True,
    enabled=True,
):

    score = validate_component_score(
        score
    )

    if (
        isinstance(weight, bool)
        or not isinstance(weight, (int, float))
        or not math.isfinite(weight)
        or weight <= 0
    ):

        raise ValueError(
            "Component weight must be "
            "a positive finite number."
        )

    if not enabled:

        status = "INFORMATIONAL_ONLY"

    elif not applicable:

        status = "NOT_APPLICABLE"

    elif score is None:

        status = "INSUFFICIENT_DATA"

    else:

        status = "AVAILABLE"

    weighted_points = (

        round(
            score * weight / 100,
            4,
        )

        if status == "AVAILABLE"

        else None
    )

    return {
        "name": name,

        "score": score,

        "weight": weight,

        "applicable": applicable,

        "enabled": enabled,

        "status": status,

        "weighted_points": weighted_points,
    }


# ==========================================
# Calculate Weighted Score
# ==========================================

def calculate_weighted_score(components):

    applicable_components = [

        component

        for component in components

        if (
            component["enabled"]
            and component["applicable"]
        )
    ]

    available_components = [

        component

        for component in applicable_components

        if component["status"] == "AVAILABLE"
    ]

    missing_components = [

        component["name"]

        for component in applicable_components

        if component["status"] != "AVAILABLE"
    ]

    applicable_weight = sum(

        component["weight"]

        for component in applicable_components
    )

    available_weight = sum(

        component["weight"]

        for component in available_components
    )

    weighted_sum = sum(

        component["score"]
        * component["weight"]

        for component in available_components
    )

    available_evidence_score = (

        round(
            weighted_sum / available_weight,
            2,
        )

        if available_weight > 0

        else None
    )

    evidence_coverage = (

        round(
            available_weight
            / applicable_weight
            * 100,
            2,
        )

        if applicable_weight > 0

        else None
    )

    overall_score = None

    if applicable_weight == 0:

        status = "NO_APPLICABLE_COMPONENTS"

    elif available_weight == 0:

        status = "INSUFFICIENT_DATA"

    elif missing_components:

        status = "PARTIAL_EVALUATION"

    else:

        status = "COMPLETE_EVALUATION"

        overall_score = (
            available_evidence_score
        )

    return {
        "overall_score": overall_score,

        "available_evidence_score":
            available_evidence_score,

        "evaluation_status": status,

        "evidence_coverage":
            evidence_coverage,

        "applicable_weight":
            applicable_weight,

        "available_weight":
            available_weight,

        "missing_components":
            missing_components,

        "components": components,

        "manual_review_required": True,
    }


# ==========================================
# Combine Matching Results
# ==========================================

def combine_matching_results(
    skill_result,
    experience_result,
    text_result,
    *,
    include_text_similarity=False,
):

    results = [
        skill_result,
        experience_result,
        text_result,
    ]

    # Prevent accidentally combining results
    # belonging to different candidates or jobs.

    for field in ("candidate_id", "job_id"):

        identifiers = {
            result[field]

            for result in results

            if result.get(field) is not None
        }

        if len(identifiers) > 1:

            raise ValueError(
                f"Inconsistent {field} "
                "in matching results."
            )

    skill_component = (
        build_scoring_component(

            name="skills",

            score=skill_result.get(
                "skill_score"
            ),

            weight=SKILL_WEIGHT,

            applicable=(
                skill_result.get(
                    "evaluation_status"
                ) != "NO_JOB_REQUIREMENTS"
            ),
        )
    )

    experience_component = (
        build_scoring_component(

            name="experience",

            score=experience_result.get(
                "experience_score"
            ),

            weight=EXPERIENCE_WEIGHT,

            applicable=(
                experience_result.get(
                    "evaluation_status"
                ) != "NO_MINIMUM_REQUIREMENT"
            ),
        )
    )

    text_component = (
        build_scoring_component(

            name="text_similarity",

            score=text_result.get(
                "text_similarity_score"
            ),

            weight=TEXT_SIMILARITY_WEIGHT,

            applicable=(
                text_result.get(
                    "evaluation_status"
                ) != "NO_JOB_TEXT"
            ),

            enabled=include_text_similarity,
        )
    )

    scoring_result = calculate_weighted_score(
        [
            skill_component,
            experience_component,
            text_component,
        ]
    )

    return {
        "candidate_id": skill_result.get(
            "candidate_id"
        ),

        "job_id": skill_result.get(
            "job_id"
        ),

        "scoring_version": SCORING_VERSION,

        "text_similarity_included":
            include_text_similarity,

        **scoring_result,
    }


# ==========================================
# Complete Candidate Evaluation
# ==========================================

def evaluate_candidate_match(
    candidate_data,
    job_requirements,
    *,
    include_text_similarity=False,
):

    skill_result = match_candidate_skills(
        candidate_data,
        job_requirements,
    )

    experience_result = (
        match_candidate_experience(
            candidate_data,
            job_requirements,
        )
    )

    text_result = match_candidate_text(
        candidate_data,
        job_requirements,
    )

    scoring_result = combine_matching_results(
        skill_result,
        experience_result,
        text_result,
        include_text_similarity=(
            include_text_similarity
        ),
    )

    return {
        "candidate_id": candidate_data.get(
            "candidate_id"
        ),

        "job_id": job_requirements.get(
            "job_id"
        ),

        "scoring": scoring_result,

        "skill_matching": skill_result,

        "experience_matching":
            experience_result,

        "text_matching": text_result,
    }
