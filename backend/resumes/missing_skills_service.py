from .skill_normalizer import create_skill_key


def detect_missing_skills(matching_result):

    # Get job skill requirements
    required_skills = matching_result[
        "required_skills"
    ]

    optional_skills = matching_result[
        "optional_skills"
    ]

    # Get matched skills
    matched_required_skills = matching_result[
        "matched_required_skills"
    ]

    matched_optional_skills = matching_result[
        "matched_optional_skills"
    ]

    # Create normalized skill keys
    matched_required_keys = {
        create_skill_key(skill)
        for skill in matched_required_skills
    }

    matched_optional_keys = {
        create_skill_key(skill)
        for skill in matched_optional_skills
    }

    # Detect missing required skills
    missing_required_skills = [
        skill
        for skill in required_skills
        if create_skill_key(skill)
        not in matched_required_keys
    ]

    # Detect missing optional skills
    missing_optional_skills = [
        skill
        for skill in optional_skills
        if create_skill_key(skill)
        not in matched_optional_keys
    ]

    # Combine all missing skills
    missing_skills = (
        missing_required_skills
        + missing_optional_skills
    )

    return {
        "missing_required_skills":
            missing_required_skills,

        "missing_optional_skills":
            missing_optional_skills,

        "missing_skills":
            missing_skills,

        "missing_required_count":
            len(missing_required_skills),

        "missing_optional_count":
            len(missing_optional_skills),

        "total_missing_skills":
            len(missing_skills),
    }