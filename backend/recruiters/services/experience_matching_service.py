
import math


# ==========================================
# Normalize Experience Value
# ==========================================

def normalize_experience(value):

    if value is None:
        return None

    if isinstance(value, bool):
        raise ValueError(
            "Invalid experience value."
        )

    try:

        experience = float(value)

    except (TypeError, ValueError, OverflowError):

        raise ValueError(
            "Experience must be a valid number."
        )

    if not math.isfinite(experience):

        raise ValueError(
            "Experience must be finite."
        )

    if experience < 0:

        raise ValueError(
            "Experience cannot be negative."
        )

    return experience


# ==========================================
# Calculate Experience Gap
# ==========================================

def calculate_experience_gap(
    candidate_experience,
    minimum_experience,
):

    if (
        candidate_experience is None
        or minimum_experience is None
    ):

        return None

    return round(
        max(
            minimum_experience
            - candidate_experience,
            0,
        ),
        2,
    )


# ==========================================
# Calculate Experience Score
# ==========================================

def calculate_experience_score(
    candidate_experience,
    minimum_experience,
):

    if candidate_experience is None:

        return None

    if (
        minimum_experience is None
        or minimum_experience == 0
    ):

        return None

    return round(
        min(
            candidate_experience
            / minimum_experience,
            1.0,
        ) * 100,
        2,
    )


# ==========================================
# Determine Experience Status
# ==========================================

def get_experience_status(
    candidate_experience,
    minimum_experience,
    maximum_experience,
):

    if (
        minimum_experience is None
        or minimum_experience == 0
    ):

        return "NO_MINIMUM_REQUIREMENT"

    if candidate_experience is None:

        return "INSUFFICIENT_DATA"

    if candidate_experience < minimum_experience:

        return "BELOW_MINIMUM"

    if (
        maximum_experience is not None
        and candidate_experience > maximum_experience
    ):

        return "ABOVE_STATED_RANGE"

    return "MEETS_REQUIREMENT"


# ==========================================
# Generate Experience Explanation
# ==========================================

def get_experience_explanation(
    status,
    candidate_experience,
    minimum_experience,
    maximum_experience,
    experience_gap,
):

    if status == "NO_MINIMUM_REQUIREMENT":

        return (
            "This job does not specify a "
            "positive minimum experience requirement."
        )

    if status == "INSUFFICIENT_DATA":

        return (
            "Candidate experience information "
            "is unavailable. Manual review is needed."
        )

    if status == "BELOW_MINIMUM":

        return (
            f"Reported experience is "
            f"{candidate_experience:g} years, "
            f"which is {experience_gap:g} years "
            f"below the stated minimum."
        )

    if status == "ABOVE_STATED_RANGE":

        return (
            f"Reported experience of "
            f"{candidate_experience:g} years "
            f"exceeds the stated maximum of "
            f"{maximum_experience:g} years. "
            "No score penalty has been applied."
        )

    return (
        f"Reported experience of "
        f"{candidate_experience:g} years "
        f"meets the minimum requirement of "
        f"{minimum_experience:g} years."
    )


# ==========================================
# Complete Experience Matching
# ==========================================

def match_candidate_experience(
    candidate_data,
    job_requirements,
):

    candidate_details = (
        candidate_data.get("experience") or {}
    )

    job_details = (
        job_requirements.get("experience") or {}
    )

    candidate_experience = normalize_experience(
        candidate_details.get("experience_years")
    )

    minimum_experience = normalize_experience(
        job_details.get("min_experience")
    )

    maximum_experience = normalize_experience(
        job_details.get("max_experience")
    )

    if (
        minimum_experience is not None
        and maximum_experience is not None
        and maximum_experience < minimum_experience
    ):

        raise ValueError(
            "Invalid job experience range."
        )

    experience_score = calculate_experience_score(
        candidate_experience,
        minimum_experience,
    )

    experience_gap = calculate_experience_gap(
        candidate_experience,
        minimum_experience,
    )

    status = get_experience_status(
        candidate_experience,
        minimum_experience,
        maximum_experience,
    )

    explanation = get_experience_explanation(
        status,
        candidate_experience,
        minimum_experience,
        maximum_experience,
        experience_gap,
    )

    meets_minimum = (
        candidate_experience >= minimum_experience
        if (
            candidate_experience is not None
            and minimum_experience is not None
            and minimum_experience > 0
        )
        else None
    )

    above_stated_range = (
        candidate_experience > maximum_experience
        if (
            candidate_experience is not None
            and maximum_experience is not None
        )
        else None
    )

    return {
        "candidate_id": candidate_data.get(
            "candidate_id"
        ),

        "job_id": job_requirements.get(
            "job_id"
        ),

        "candidate_experience":
            candidate_experience,

        "min_experience":
            minimum_experience,

        "max_experience":
            maximum_experience,

        "experience_score":
            experience_score,

        "experience_gap":
            experience_gap,

        "evaluation_status":
            status,

        "meets_minimum":
            meets_minimum,

        "above_stated_range":
            above_stated_range,

        "explanation":
            explanation,

        "data_availability": {

            "has_candidate_experience": (
                candidate_experience is not None
            ),

            "has_experience_requirement": (
                minimum_experience is not None
                and minimum_experience > 0
            ),

            "has_maximum_experience": (
                maximum_experience is not None
            ),
        },
    }
