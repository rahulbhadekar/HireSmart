from django.db.models import Prefetch

from jobs.models import Job, JobSkill

from .job_matching_service import match_skills
from .match_score_service import calculate_match_score
from .missing_skills_service import detect_missing_skills
from .feedback_service import get_match_category


MINIMUM_MATCH_SCORE = 30
DEFAULT_RECOMMENDATION_LIMIT = 10


def rank_jobs(
    resume_skills,
    jobs,
    min_score=MINIMUM_MATCH_SCORE,
    limit=DEFAULT_RECOMMENDATION_LIMIT
):

    recommendations = []

    for job in jobs:

        required_skills = []
        optional_skills = []

        for job_skill in job.job_skills.all():

            if job_skill.is_required:

                required_skills.append(
                    job_skill.skill.name
                )

            else:

                optional_skills.append(
                    job_skill.skill.name
                )

        matching_result = match_skills(
            resume_skills,
            required_skills,
            optional_skills
        )

        score = calculate_match_score(
            matching_result
        )

        # Skip jobs without requirements
        if score is None:
            continue

        # Skip jobs below minimum score
        if score < min_score:
            continue

        missing_result = detect_missing_skills(
            matching_result
        )

        recommendations.append({
            "job_id": job.id,
            "job_title": job.title,
            "company": job.company.name,
            "location": job.location,
            "job_type": job.job_type,
            "work_mode": job.work_mode,

            "match_score": score,

            "match_category":
                get_match_category(score),

            "matched_required_skills":
                matching_result[
                    "matched_required_skills"
                ],

            "matched_optional_skills":
                matching_result[
                    "matched_optional_skills"
                ],

            "missing_required_skills":
                missing_result[
                    "missing_required_skills"
                ],

            "missing_optional_skills":
                missing_result[
                    "missing_optional_skills"
                ],

            "total_missing_skills":
                missing_result[
                    "total_missing_skills"
                ],
        })

    # Sort by highest score, then fewer required gaps
    recommendations.sort(
        key=lambda item: (
            -item["match_score"],
            len(item["missing_required_skills"]),
            -item["job_id"]
        )
    )

    return recommendations[:limit]


def recommend_jobs(
    resume_analysis,
    min_score=MINIMUM_MATCH_SCORE,
    limit=DEFAULT_RECOMMENDATION_LIMIT
):

    if not 0 <= min_score <= 100:

        raise ValueError(
            "Minimum score must be between 0 and 100."
        )

    if not isinstance(limit, int) or limit < 1:

        raise ValueError(
            "Limit must be a positive integer."
        )

    candidate_id = (
        resume_analysis.resume.candidate_id
    )

    # Fetch only active jobs
    jobs = Job.objects.filter(
        status__iexact="active"
    ).exclude(
        applications__candidate_id=candidate_id
    ).select_related(
        "company"
    ).prefetch_related(
        Prefetch(
            "job_skills",
            queryset=JobSkill.objects.select_related(
                "skill"
            )
        )
    )

    return rank_jobs(
        resume_skills=resume_analysis.extracted_skills,
        jobs=jobs,
        min_score=min_score,
        limit=limit
    )