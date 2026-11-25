
from resumes.job_matching_service import (
    get_job_skill_requirements,
)

from resumes.skill_extractor import (
    extract_skills,
)

from resumes.skill_normalizer import (
    normalize_skills,
    create_skill_key,
)

from .text_preprocessing_service import (
    prepare_matching_text,
)


# ==========================================
# Validate Job Ownership
# ==========================================

def validate_job_ownership(job, recruiter):

    if job.recruiter_id != recruiter.id:

        raise PermissionError(
            "You cannot access this job."
        )


# ==========================================
# Extract Configured Job Skills
# ==========================================

def get_configured_job_skills(job):

    requirements = get_job_skill_requirements(
        job
    )

    required_skills = requirements[
        "required_skills"
    ]

    optional_skills = requirements[
        "optional_skills"
    ]

    return {
        "required_skills": required_skills,

        "optional_skills": optional_skills,

        "total_required_skills": len(
            required_skills
        ),

        "total_optional_skills": len(
            optional_skills
        ),

        "total_configured_skills": (
            len(required_skills)
            + len(optional_skills)
        ),
    }


# ==========================================
# Extract Description Skills
# ==========================================

def get_description_skills(job):

    description = job.description or ""

    if not description.strip():
        return []

    return normalize_skills(
        extract_skills(description)
    )


# ==========================================
# Identify Additional Description Skills
# ==========================================

def get_additional_description_skills(
    description_skills,
    required_skills,
    optional_skills,
):

    configured_keys = {
        create_skill_key(skill)
        for skill in (
            required_skills + optional_skills
        )
    }

    return [
        skill
        for skill in description_skills
        if create_skill_key(skill)
        not in configured_keys
    ]


# ==========================================
# Extract Experience Requirements
# ==========================================

def get_job_experience_requirements(job):

    minimum = (
        float(job.min_experience)
        if job.min_experience is not None
        else None
    )

    maximum = (
        float(job.max_experience)
        if job.max_experience is not None
        else None
    )

    if minimum is not None and minimum < 0:

        raise ValueError(
            "Minimum experience cannot be negative."
        )

    if maximum is not None and maximum < 0:

        raise ValueError(
            "Maximum experience cannot be negative."
        )

    if (
        minimum is not None
        and maximum is not None
        and maximum < minimum
    ):

        raise ValueError(
            "Maximum experience cannot be "
            "less than minimum experience."
        )

    return {
        "min_experience": minimum,

        "max_experience": maximum,

        "has_experience_requirement": (
            minimum is not None
            and minimum > 0
        ),
    }


# ==========================================
# Prepare Job Matching Text
# ==========================================

def get_job_matching_text(
    job,
    required_skills,
    optional_skills,
    description_skills,
):

    # Restrict matching text to technical
    # skills instead of the entire job
    # description.

    technical_skills = normalize_skills(
        required_skills
        + optional_skills
        + description_skills
    )

    return prepare_matching_text(
        " ".join(technical_skills)
    )


# ==========================================
# Extract Complete Job Requirements
# ==========================================

def extract_job_requirements(
    job,
    recruiter,
):

    validate_job_ownership(
        job,
        recruiter,
    )

    configured = get_configured_job_skills(
        job
    )

    required_skills = configured[
        "required_skills"
    ]

    optional_skills = configured[
        "optional_skills"
    ]

    description_skills = get_description_skills(
        job
    )

    additional_skills = (
        get_additional_description_skills(
            description_skills,
            required_skills,
            optional_skills,
        )
    )

    experience = (
        get_job_experience_requirements(job)
    )

    matching_text = get_job_matching_text(
        job,
        required_skills,
        optional_skills,
        description_skills,
    )

    return {
        "job_id": job.id,

        "job_title": job.title,

        "company_name": job.company.name,

        "location": job.location,

        "job_type": job.job_type,

        "work_mode": job.work_mode,

        "status": job.status,

        **configured,

        "description_skills": description_skills,

        "additional_description_skills":
            additional_skills,

        "experience": experience,

        "matching_text": matching_text,

        "data_availability": {
            "has_required_skills": bool(
                required_skills
            ),

            "has_optional_skills": bool(
                optional_skills
            ),

            "has_configured_skills": bool(
                required_skills or optional_skills
            ),

            "has_description_skills": bool(
                description_skills
            ),

            "has_experience_requirement":
                experience[
                    "has_experience_requirement"
                ],
        },
    }
