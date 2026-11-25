REQUIRED_SKILL_WEIGHT = 80
OPTIONAL_SKILL_WEIGHT = 20


def calculate_match_score(matching_result):

    total_required = matching_result[
        "total_required_skills"
    ]

    total_optional = matching_result[
        "total_optional_skills"
    ]

    matched_required = matching_result[
        "matched_required_count"
    ]

    matched_optional = matching_result[
        "matched_optional_count"
    ]

    # Calculate individual skill match ratios
    required_ratio = (
        matched_required / total_required
        if total_required > 0
        else 0
    )

    optional_ratio = (
        matched_optional / total_optional
        if total_optional > 0
        else 0
    )

    # Both required and optional skills exist
    if total_required > 0 and total_optional > 0:

        score = (
            required_ratio * REQUIRED_SKILL_WEIGHT
            + optional_ratio * OPTIONAL_SKILL_WEIGHT
        )

    # Only required skills exist
    elif total_required > 0:

        score = required_ratio * 100

    # Only optional skills exist
    elif total_optional > 0:

        score = optional_ratio * 100

    # No job skill requirements
    else:

        return None

    return round(
        max(0, min(100, score)),
        2
    )