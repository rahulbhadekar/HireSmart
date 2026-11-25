
from django.db.models import Count, Q

from applications.models import Application

from candidates.models import CandidateSkill, SavedJob

from resumes.models import Resume, ResumeAnalysis


# ==========================================
# Profile Completion Calculation
# ==========================================

def calculate_profile_completion(
    candidate,
    total_skills,
    total_resumes,
):

    user = candidate.user

    criteria = [
        {
            "id": "full_name",
            "label": "Add your full name",
            "weight": 10,
            "completed": bool(
                user.first_name.strip()
                and user.last_name.strip()
            ),
            "path": "/candidate/profile",
        },
        {
            "id": "phone",
            "label": "Add your phone number",
            "weight": 10,
            "completed": bool(
                candidate.phone.strip()
            ),
            "path": "/candidate/profile",
        },
        {
            "id": "location",
            "label": "Add your location",
            "weight": 10,
            "completed": bool(
                candidate.location.strip()
            ),
            "path": "/candidate/profile",
        },
        {
            "id": "bio",
            "label": "Write a professional bio",
            "weight": 15,
            "completed": bool(
                candidate.bio.strip()
            ),
            "path": "/candidate/profile",
        },
        {
            "id": "education",
            "label": "Add your education",
            "weight": 15,
            "completed": bool(
                candidate.education.strip()
            ),
            "path": "/candidate/profile",
        },
        {
            "id": "skills",
            "label": "Add professional skills",
            "weight": 20,
            "completed": total_skills > 0,
            "path": "/candidate/skills",
        },
        {
            "id": "professional_links",
            "label": "Add LinkedIn or portfolio",
            "weight": 5,
            "completed": bool(
                candidate.linkedin_url.strip()
                or candidate.portfolio_url.strip()
            ),
            "path": "/candidate/profile",
        },
        {
            "id": "resume",
            "label": "Upload your resume",
            "weight": 15,
            "completed": total_resumes > 0,
            "path": "/candidate/resumes",
        },
    ]

    percentage = sum(
        item["weight"]
        for item in criteria
        if item["completed"]
    )

    completed_items = [
        item
        for item in criteria
        if item["completed"]
    ]

    pending_items = [
        item
        for item in criteria
        if not item["completed"]
    ]

    return {
        "percentage": percentage,
        "total_items": len(criteria),
        "completed_count": len(completed_items),
        "pending_count": len(pending_items),
        "completed_items": completed_items,
        "pending_items": pending_items,
        "items": criteria,
        "is_complete": percentage == 100,
    }


# ==========================================
# Application Statistics
# ==========================================

def get_application_statistics(candidate_id):

    applications = Application.objects.filter(
        candidate_id=candidate_id
    )

    statistics = applications.aggregate(

        total_applications=Count("id"),

        applied=Count(
            "id",
            filter=Q(
                status=Application.ApplicationStatus.APPLIED
            ),
        ),

        reviewing=Count(
            "id",
            filter=Q(
                status=Application.ApplicationStatus.REVIEWING
            ),
        ),

        shortlisted=Count(
            "id",
            filter=Q(
                status=Application.ApplicationStatus.SHORTLISTED
            ),
        ),

        rejected=Count(
            "id",
            filter=Q(
                status=Application.ApplicationStatus.REJECTED
            ),
        ),

        hired=Count(
            "id",
            filter=Q(
                status=Application.ApplicationStatus.HIRED
            ),
        ),
    )

    return statistics


# ==========================================
# Recent Applications
# ==========================================

def get_recent_applications(
    candidate_id,
    limit=5,
):

    applications = (
        Application.objects
        .filter(candidate_id=candidate_id)
        .values(
            "id",
            "job_id",
            "job__title",
            "job__company__name",
            "status",
            "applied_at",
            "updated_at",
        )
        .order_by("-applied_at", "-id")[:limit]
    )

    return [
        {
            "id": application["id"],
            "job_id": application["job_id"],
            "job_title": application["job__title"],
            "company_name": application[
                "job__company__name"
            ],
            "status": application["status"],
            "applied_at": application["applied_at"],
            "updated_at": application["updated_at"],
        }
        for application in applications
    ]


# ==========================================
# Primary Resume Information
# ==========================================

def get_primary_resume(candidate_id):

    return (
        Resume.objects
        .filter(
            candidate_id=candidate_id,
            is_primary=True,
        )
        .values(
            "id",
            "original_filename",
            "is_primary",
            "uploaded_at",
        )
        .first()
    )


# ==========================================
# Resume Analysis Summary Formatter
# ==========================================

def format_analysis_summary(analysis):

    if analysis is None:
        return None

    return {
        "id": analysis["id"],
        "resume_id": analysis["resume_id"],
        "resume_name": analysis[
            "resume__original_filename"
        ],
        "job_id": analysis["job_id"],
        "job_title": analysis["job__title"],
        "match_score": analysis["match_score"],
        "missing_skills": (
            analysis["missing_skills"] or []
        ),
        "analyzed_at": analysis["analyzed_at"],
    }


# ==========================================
# Resume Intelligence Summary
# ==========================================

def get_resume_intelligence(candidate_id):

    analyses = ResumeAnalysis.objects.filter(
        resume__candidate_id=candidate_id
    )

    analysis_fields = (
        "id",
        "resume_id",
        "resume__original_filename",
        "job_id",
        "job__title",
        "match_score",
        "missing_skills",
        "analyzed_at",
    )

    latest_analysis = (
        analyses
        .values(*analysis_fields)
        .order_by("-analyzed_at", "-id")
        .first()
    )

    latest_scored_analysis = (
        analyses
        .filter(match_score__isnull=False)
        .values(*analysis_fields)
        .order_by("-analyzed_at", "-id")
        .first()
    )

    return {
        "total_analyses": analyses.count(),

        "has_analysis": latest_analysis is not None,

        "has_match_score": (
            latest_scored_analysis is not None
        ),

        "latest_analysis": format_analysis_summary(
            latest_analysis
        ),

        "latest_scored_analysis": format_analysis_summary(
            latest_scored_analysis
        ),

        "match_score": (
            latest_scored_analysis["match_score"]
            if latest_scored_analysis is not None
            else None
        ),

        "missing_skills": (
            latest_scored_analysis["missing_skills"] or []
            if latest_scored_analysis is not None
            else []
        ),

        "last_analyzed_at": (
            latest_analysis["analyzed_at"]
            if latest_analysis is not None
            else None
        ),
    }


# ==========================================
# Combined Candidate Dashboard
# ==========================================

def get_candidate_dashboard(candidate):

    candidate_id = candidate.id

    user = candidate.user

    # Candidate statistics

    total_skills = CandidateSkill.objects.filter(
        candidate_id=candidate_id
    ).count()

    total_saved_jobs = SavedJob.objects.filter(
        candidate_id=candidate_id
    ).count()

    total_resumes = Resume.objects.filter(
        candidate_id=candidate_id
    ).count()

    # Application statistics

    application_statistics = (
        get_application_statistics(candidate_id)
    )

    # Profile completion

    profile_completion = (
        calculate_profile_completion(
            candidate=candidate,
            total_skills=total_skills,
            total_resumes=total_resumes,
        )
    )

    # Recent applications

    recent_applications = (
        get_recent_applications(candidate_id)
    )

    # Primary resume

    primary_resume = get_primary_resume(
        candidate_id
    )

    # Resume intelligence

    resume_intelligence = (
        get_resume_intelligence(candidate_id)
    )

    # Combined dashboard response

    return {
        "candidate": {
            "id": candidate_id,
            "user_id": user.id,
            "username": user.username,
            "first_name": user.first_name,
            "last_name": user.last_name,
            "full_name": (
                user.get_full_name().strip()
                or user.username
            ),
        },

        "statistics": {
            "total_applications": (
                application_statistics[
                    "total_applications"
                ]
            ),
            "saved_jobs": total_saved_jobs,
            "total_resumes": total_resumes,
            "total_skills": total_skills,
            "profile_completion": (
                profile_completion["percentage"]
            ),
        },

        "application_summary": application_statistics,

        "profile_completion": profile_completion,

        "recent_applications": recent_applications,

        "primary_resume": primary_resume,

        "resume_intelligence": resume_intelligence,
    }
