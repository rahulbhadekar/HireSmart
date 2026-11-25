
from django.db.models import Count, Q

from jobs.models import Job
from applications.models import Application


# ==========================================
# Recruiter Job Statistics
# ==========================================

def get_job_statistics(user):

    jobs = Job.objects.filter(
        recruiter=user
    )

    return jobs.aggregate(

        total_jobs=Count("id"),

        active_jobs=Count(
            "id",
            filter=Q(
                status=Job.JobStatus.ACTIVE
            ),
        ),

        closed_jobs=Count(
            "id",
            filter=Q(
                status=Job.JobStatus.CLOSED
            ),
        ),

        draft_jobs=Count(
            "id",
            filter=Q(
                status=Job.JobStatus.DRAFT
            ),
        ),
    )


# ==========================================
# Recruiter Application Statistics
# ==========================================

def get_application_statistics(user):

    applications = Application.objects.filter(
        job__recruiter=user
    )

    return applications.aggregate(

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


# ==========================================
# Recent Applications
# ==========================================

def get_recent_applications(user, limit=5):

    applications = (
        Application.objects
        .filter(job__recruiter=user)
        .select_related(
            "candidate__user",
            "job",
            "job__company",
        )
        .order_by("-applied_at", "-id")[:limit]
    )

    return [
        {
            "id": application.id,

            "candidate_id": application.candidate_id,

            "candidate_name": (
                application.candidate.user.get_full_name().strip()
                or application.candidate.user.username
            ),

            "job_id": application.job_id,

            "job_title": application.job.title,

            "company_name": application.job.company.name,

            "status": application.status,

            "applied_at": application.applied_at,

            "updated_at": application.updated_at,
        }

        for application in applications
    ]


# ==========================================
# Recent Job Postings
# ==========================================

def get_recent_jobs(user, limit=5):

    jobs = (
        Job.objects
        .filter(recruiter=user)
        .select_related("company")
        .annotate(
            total_applications=Count("applications")
        )
        .order_by("-created_at", "-id")[:limit]
    )

    return [
        {
            "id": job.id,

            "title": job.title,

            "company_name": job.company.name,

            "location": job.location,

            "job_type": job.job_type,

            "work_mode": job.work_mode,

            "status": job.status,

            "total_applications": job.total_applications,

            "created_at": job.created_at,
        }

        for job in jobs
    ]


# ==========================================
# Combined Recruiter Dashboard
# ==========================================

def get_recruiter_dashboard(recruiter):

    user = recruiter.user

    job_statistics = get_job_statistics(user)

    application_statistics = (
        get_application_statistics(user)
    )

    recent_applications = get_recent_applications(user)

    recent_jobs = get_recent_jobs(user)

    company = recruiter.company

    return {

        "recruiter": {
            "id": recruiter.id,
            "user_id": user.id,
            "username": user.username,
            "first_name": user.first_name,
            "last_name": user.last_name,

            "full_name": (
                user.get_full_name().strip()
                or user.username
            ),

            "designation": recruiter.designation,

            "is_verified": recruiter.is_verified,
        },

        "company": {
            "id": company.id,
            "name": company.name,
            "industry": company.industry,
            "location": company.location,
        } if company else None,

        "statistics": {
            **job_statistics,

            "total_applications": (
                application_statistics["total_applications"]
            ),

            "shortlisted_applications": (
                application_statistics["shortlisted"]
            ),

            "hired_applications": (
                application_statistics["hired"]
            ),
        },

        "job_summary": job_statistics,

        "application_summary": application_statistics,

        "recent_applications": recent_applications,

        "recent_jobs": recent_jobs,
    }
