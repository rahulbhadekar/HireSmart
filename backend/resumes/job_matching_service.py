from .skill_normalizer import (
    normalize_skills,
    create_skill_key,
)


def get_job_skill_requirements(job):

    required_skills = []
    optional_skills = []

    job_skills = job.job_skills.select_related("skill")

    for job_skill in job_skills:

        skill_name = job_skill.skill.name

        if job_skill.is_required:

            required_skills.append(skill_name)

        else:

            optional_skills.append(skill_name)

    required_skills = normalize_skills(
        required_skills
    )

    optional_skills = normalize_skills(
        optional_skills
    )

    # Required skills take priority
    required_keys = {
        create_skill_key(skill)
        for skill in required_skills
    }

    optional_skills = [
        skill
        for skill in optional_skills
        if create_skill_key(skill) not in required_keys
    ]

    return {
        "required_skills": required_skills,
        "optional_skills": optional_skills,
    }


def match_skills(
    resume_skills,
    required_skills,
    optional_skills=None
):

    resume_skills = normalize_skills(
        resume_skills
    )

    required_skills = normalize_skills(
        required_skills
    )

    optional_skills = normalize_skills(
        optional_skills or []
    )

    resume_keys = {
        create_skill_key(skill)
        for skill in resume_skills
    }

    required_keys = {
        create_skill_key(skill)
        for skill in required_skills
    }

    optional_skills = [
        skill
        for skill in optional_skills
        if create_skill_key(skill) not in required_keys
    ]

    matched_required_skills = [
        skill
        for skill in required_skills
        if create_skill_key(skill) in resume_keys
    ]

    matched_optional_skills = [
        skill
        for skill in optional_skills
        if create_skill_key(skill) in resume_keys
    ]

    return {
        "resume_skills": resume_skills,
        "required_skills": required_skills,
        "optional_skills": optional_skills,

        "matched_required_skills": matched_required_skills,
        "matched_optional_skills": matched_optional_skills,

        "total_resume_skills": len(resume_skills),

        "total_required_skills": len(required_skills),

        "total_optional_skills": len(optional_skills),

        "matched_required_count": len(
            matched_required_skills
        ),

        "matched_optional_count": len(
            matched_optional_skills
        ),
    }


def match_resume_with_job(resume_skills, job):

    requirements = get_job_skill_requirements(job)

    result = match_skills(
        resume_skills=resume_skills,

        required_skills=requirements[
            "required_skills"
        ],

        optional_skills=requirements[
            "optional_skills"
        ],
    )

    result["job_id"] = job.id
    result["job_title"] = job.title

    return result