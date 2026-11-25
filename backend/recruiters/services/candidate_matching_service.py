
from resumes.job_matching_service import (
    match_skills,
)

from resumes.match_score_service import (
    calculate_match_score,
)

from resumes.skill_normalizer import (
    normalize_skills,
    create_skill_key,
)


# ==========================================
# Calculate Match Percentage
# ==========================================

def calculate_percentage(matched, total):

    if total <= 0:
        return None

    return round(
        (matched / total) * 100,
        2,
    )


# ==========================================
# Identify Missing Skills
# ==========================================

def get_missing_skills(
    required_skills,
    matched_skills,
):

    matched_keys = {
        create_skill_key(skill)
        for skill in matched_skills
    }

    return [
        skill
        for skill in required_skills
        if create_skill_key(skill)
        not in matched_keys
    ]


# ==========================================
# Match Additional Description Skills
# ==========================================

def match_additional_skills(
    candidate_skills,
    additional_skills,
):

    candidate_keys = {
        create_skill_key(skill)
        for skill in candidate_skills
    }

    additional_skills = normalize_skills(
        additional_skills
    )

    matched = [
        skill
        for skill in additional_skills
        if create_skill_key(skill)
        in candidate_keys
    ]

    missing = get_missing_skills(
        additional_skills,
        matched,
    )

    return {
        "skills": additional_skills,

        "matched_skills": matched,

        "missing_skills": missing,

        "total_skills": len(
            additional_skills
        ),

        "matched_count": len(matched),

        "match_percentage": (
            calculate_percentage(
                len(matched),
                len(additional_skills),
            )
        ),
    }


# ==========================================
# Build Skill Evidence
# ==========================================

def build_skill_evidence(
    skills,
    skill_sources,
):

    source_map = {
        create_skill_key(item["skill"]):
            item["sources"]
        for item in skill_sources
    }

    return [
        {
            "skill": skill,

            "sources": source_map.get(
                create_skill_key(skill),
                [],
            ),
        }
        for skill in skills
    ]


# ==========================================
# Candidate Skill Matching
# ==========================================

def match_candidate_skills(
    candidate_data,
    job_requirements,
):

    candidate_skills = normalize_skills(
        candidate_data.get("skills", [])
    )

    required_skills = job_requirements.get(
        "required_skills",
        [],
    )

    optional_skills = job_requirements.get(
        "optional_skills",
        [],
    )

    additional_skills = job_requirements.get(
        "additional_description_skills",
        [],
    )

    # Reuse existing matching engine

    matching = match_skills(
        resume_skills=candidate_skills,
        required_skills=required_skills,
        optional_skills=optional_skills,
    )

    required_skills = matching[
        "required_skills"
    ]

    optional_skills = matching[
        "optional_skills"
    ]

    matched_required = matching[
        "matched_required_skills"
    ]

    matched_optional = matching[
        "matched_optional_skills"
    ]

    missing_required = get_missing_skills(
        required_skills,
        matched_required,
    )

    missing_optional = get_missing_skills(
        optional_skills,
        matched_optional,
    )

    has_candidate_skills = bool(
        candidate_skills
    )

    has_job_requirements = bool(
        required_skills or optional_skills
    )

    # Missing candidate information
    # must not automatically become zero.

    if not has_candidate_skills:

        skill_score = None

    else:

        skill_score = calculate_match_score(
            matching
        )

    # Calculate individual match percentages

    required_percentage = (
        calculate_percentage(
            len(matched_required),
            len(required_skills),
        )
        if has_candidate_skills
        else None
    )

    optional_percentage = (
        calculate_percentage(
            len(matched_optional),
            len(optional_skills),
        )
        if has_candidate_skills
        else None
    )

    # Additional skills are informational.
    # They do not change the core skill score.

    additional_result = (
        match_additional_skills(
            candidate_skills,
            additional_skills,
        )
    )

    if not has_candidate_skills:

        additional_result[
            "match_percentage"
        ] = None

    # Track detected skill sources

    skill_sources = candidate_data.get(
        "skill_sources",
        [],
    )

    matched_skills = normalize_skills(
        matched_required + matched_optional
    )

    # Determine evaluation status

    if not has_job_requirements:

        evaluation_status = (
            "NO_JOB_REQUIREMENTS"
        )

    elif not has_candidate_skills:

        evaluation_status = (
            "INSUFFICIENT_CANDIDATE_DATA"
        )

    else:

        evaluation_status = "EVALUATED"

    # Prepare final matching result

    return {
        "candidate_id": candidate_data.get(
            "candidate_id"
        ),

        "job_id": job_requirements.get(
            "job_id"
        ),

        "skill_score": skill_score,

        "evaluation_status":
            evaluation_status,

        "candidate_skills":
            candidate_skills,

        "required": {
            "skills": required_skills,

            "matched_skills":
                matched_required,

            "missing_skills":
                missing_required,

            "total_skills":
                len(required_skills),

            "matched_count":
                len(matched_required),

            "match_percentage":
                required_percentage,
        },

        "optional": {
            "skills": optional_skills,

            "matched_skills":
                matched_optional,

            "missing_skills":
                missing_optional,

            "total_skills":
                len(optional_skills),

            "matched_count":
                len(matched_optional),

            "match_percentage":
                optional_percentage,
        },

        "additional": additional_result,

        "matched_skill_evidence":
            build_skill_evidence(
                matched_skills,
                skill_sources,
            ),

        "data_availability": {
            "has_candidate_skills":
                has_candidate_skills,

            "has_job_requirements":
                has_job_requirements,
        },
    }
