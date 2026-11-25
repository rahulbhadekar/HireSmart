
from django.core.exceptions import ObjectDoesNotExist

from applications.models import Application

from resumes.skill_normalizer import (
    normalize_skills,
    create_skill_key,
)


# ==========================================
# Fetch Authorized Job Applicants
# ==========================================

def get_job_applications(job, recruiter):

    if job.recruiter_id != recruiter.id:

        raise PermissionError(
            "You cannot access applicants for this job."
        )

    return Application.objects.filter(
        job_id=job.id,
        job__recruiter_id=recruiter.id,
    ).select_related(
        "job",
        "candidate",
        "candidate__user",
        "candidate__settings",
    ).order_by("id")


# ==========================================
# Extract Candidate Profile Skills
# ==========================================

def get_candidate_profile_skills(candidate):

    skills = [
        item.skill.name
        for item in candidate.candidate_skills.select_related(
            "skill"
        ).all()
    ]

    return normalize_skills(skills)


# ==========================================
# Select Primary or Latest Resume
# Reserved for future authorized workflows
# ==========================================

def get_candidate_resume(candidate):

    resumes = list(
        candidate.resumes.all()
    )

    if not resumes:
        return None

    primary_resume = next(
        (
            resume
            for resume in resumes
            if resume.is_primary
        ),
        None,
    )

    if primary_resume is not None:
        return primary_resume

    return max(
        resumes,
        key=lambda resume: (
            resume.uploaded_at,
            resume.id,
        ),
    )


# ==========================================
# Retrieve Latest Resume Analysis
# Reserved for future authorized workflows
# ==========================================

def get_latest_resume_analysis(resume):

    if resume is None:
        return None

    analyses = list(
        resume.analyses.all()
    )

    if not analyses:
        return None

    return max(
        analyses,
        key=lambda analysis: (
            analysis.analyzed_at,
            analysis.id,
        ),
    )


# ==========================================
# Extract Previously Detected Resume Skills
# ==========================================

def get_resume_skills(analysis):

    if analysis is None:
        return []

    skills = analysis.extracted_skills

    if not isinstance(skills, list):
        return []

    valid_skills = [
        skill
        for skill in skills
        if isinstance(skill, str)
        and skill.strip()
    ]

    return normalize_skills(valid_skills)


# ==========================================
# Merge Profile and Resume Skills
# ==========================================

def merge_candidate_skills(
    profile_skills,
    resume_skills,
):

    return normalize_skills(
        profile_skills + resume_skills
    )


# ==========================================
# Track Skill Evidence Sources
# ==========================================

def get_skill_sources(
    profile_skills,
    resume_skills,
):

    profile_keys = {
        create_skill_key(skill)
        for skill in normalize_skills(
            profile_skills
        )
    }

    resume_keys = {
        create_skill_key(skill)
        for skill in normalize_skills(
            resume_skills
        )
    }

    all_skills = merge_candidate_skills(
        profile_skills,
        resume_skills,
    )

    result = []

    for skill in all_skills:

        key = create_skill_key(skill)

        sources = []

        if key in profile_keys:
            sources.append("PROFILE")

        if key in resume_keys:
            sources.append("RESUME")

        result.append({
            "skill": skill,
            "sources": sources,
        })

    return result


# ==========================================
# Extract Candidate Experience
# ==========================================

def get_candidate_experience(candidate):

    experiences = list(
        candidate.experiences.all()
    )

    experience_years = (
        float(candidate.experience_years)
        if candidate.experience_years is not None
        else None
    )

    # The model defaults to zero.
    # Without supporting information, zero
    # cannot reliably distinguish a fresher
    # from an incomplete profile.

    if (
        experience_years == 0
        and not experiences
    ):

        experience_years = None

    return {

        "experience_years":
            experience_years,

        "experience_count":
            len(experiences),

        "has_experience_records":
            bool(experiences),

        "experiences": [

            {

                "job_title":
                    experience.job_title,

                "employment_type":
                    experience.employment_type,

                "start_date":
                    experience.start_date,

                "end_date":
                    experience.end_date,

                "is_current":
                    experience.is_current,
            }

            for experience in experiences
        ],
    }


# ==========================================
# Extract Education Information
# Reserved for future authorized workflows
# ==========================================

def get_candidate_education(candidate):

    educations = list(
        candidate.educations.all()
    )

    return {

        "education_count":
            len(educations),

        "educations": [

            {

                "degree":
                    education.degree,

                "field_of_study":
                    education.field_of_study,
            }

            for education in educations
        ],
    }


# ==========================================
# Prepare Professional Matching Text
# ==========================================

def get_candidate_matching_text(
    candidate,
    skills,
):

    # Use technical skills only.
    # Do not include personal information,
    # institution names or private resume text.

    return " ".join(
        normalize_skills(skills)
    )


# ==========================================
# Validate Candidate Privacy Settings
# ==========================================

def get_candidate_access_status(candidate):

    if not candidate.user.is_active:

        return "ACCOUNT_INACTIVE"

    try:

        settings = candidate.settings

    except ObjectDoesNotExist:

        return "SETTINGS_NOT_CONFIGURED"

    if settings is None:

        return "SETTINGS_NOT_CONFIGURED"

    if settings.profile_visibility is not True:

        return "PROFILE_RESTRICTED"

    return "PROFILE_AVAILABLE"


# ==========================================
# Secure Candidate Data Extraction
# ==========================================

def extract_candidate_data(
    application,
    recruiter,
):

    # Validate recruiter ownership.

    if application.job.recruiter_id != recruiter.id:

        raise PermissionError(
            "You cannot access this application."
        )

    candidate = application.candidate

    # Validate candidate privacy.

    access_status = get_candidate_access_status(
        candidate
    )

    profile_allowed = (
        access_status == "PROFILE_AVAILABLE"
    )

    # Default restricted evidence.

    profile_skills = []

    experience = {

        "experience_years": None,

        "experience_count": None,

        "has_experience_records": None,

        "experiences": [],
    }

    education = {

        "education_count": None,

        "educations": [],
    }

    # Extract professional information
    # only when profile access is permitted.

    if profile_allowed:

        profile_skills = (
            get_candidate_profile_skills(
                candidate
            )
        )

        experience = get_candidate_experience(
            candidate
        )

    # Resume sharing is not implemented.
    # Recruiter matching must not access
    # private resumes or resume analyses.

    resume_skills = []

    all_skills = normalize_skills(
        profile_skills
    )

    matching_text = get_candidate_matching_text(
        candidate,
        all_skills,
    )

    # Return privacy-aware matching data.

    return {

        "candidate_id":
            candidate.id,

        "application_id":
            application.id,

        "application_status":
            application.status,

        "applied_at":
            application.applied_at,

        "profile_skills":
            profile_skills,

        "resume_skills":
            resume_skills,

        "skills":
            all_skills,

        "total_skills": (

            len(all_skills)

            if profile_allowed

            else None
        ),

        "skill_sources": get_skill_sources(

            profile_skills,

            resume_skills,
        ),

        "experience":
            experience,

        "education":
            education,

        "resume": {

            "access_status":
                "NOT_AUTHORIZED",

            "has_resume":
                None,

            "has_analysis":
                None,

            "analyzed_at":
                None,
        },

        "matching_text":
            matching_text,

        "privacy": {

            "profile_access_allowed":
                profile_allowed,

            "profile_access_status":
                access_status,

            "resume_access_allowed":
                False,
        },

        "data_availability": {

            "has_skills":
                bool(all_skills),

            "has_experience": (

                experience["experience_years"]
                is not None
            ),

            "has_education":
                None,

            "has_resume_analysis":
                None,
        },
    }
