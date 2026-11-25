from collections import defaultdict

from .models import ResumeAnalysis

from .skill_normalizer import normalize_skills

from .learning_resources import (
    get_learning_resource,
)


def get_learning_priority(frequency, total_jobs):

    if total_jobs == 0:

        return "LOW"

    ratio = frequency / total_jobs

    if ratio >= 0.50:

        return "HIGH"

    if ratio >= 0.25:

        return "MEDIUM"

    return "LOW"


def get_skill_gap_analysis(candidate_id):

    # Fetch latest analysis for each resume-job pair

    analyses = ResumeAnalysis.objects.filter(
        resume__candidate_id=candidate_id,
        job_id__isnull=False
    ).order_by(
        "resume_id",
        "job_id",
        "-analyzed_at",
        "-id"
    ).distinct(
        "resume_id",
        "job_id"
    ).values(
        "job_id",
        "missing_skills"
    )

    # Group missing skills by unique jobs

    analyzed_job_ids = set()

    missing_skill_jobs = defaultdict(set)

    for analysis in analyses.iterator():

        job_id = analysis["job_id"]

        analyzed_job_ids.add(job_id)

        missing_skills = normalize_skills(
            analysis["missing_skills"]
        )

        for skill in missing_skills:

            missing_skill_jobs[skill].add(
                job_id
            )

    total_jobs = len(analyzed_job_ids)

    recommendations = []

    # Generate learning recommendations

    for skill, job_ids in missing_skill_jobs.items():

        frequency = len(job_ids)

        priority = get_learning_priority(
            frequency,
            total_jobs
        )

        occurrence_percentage = round(
            (frequency / total_jobs) * 100,
            2
        )

        resource = get_learning_resource(
            skill
        )

        recommendations.append({

            "skill": skill,

            "category":
                resource["category"],

            "missing_in_jobs": frequency,

            "occurrence_percentage":
                occurrence_percentage,

            "priority": priority,

            "affected_job_ids":
                sorted(job_ids),

            "learning_path":
                resource["learning_path"],

            "resource_url":
                resource["resource_url"],

        })

    # Sort recommendations by frequency

    recommendations.sort(
        key=lambda item: (
            -item["missing_in_jobs"],
            item["skill"].casefold()
        )
    )

    high_priority_count = sum(
        item["priority"] == "HIGH"
        for item in recommendations
    )

    medium_priority_count = sum(
        item["priority"] == "MEDIUM"
        for item in recommendations
    )

    low_priority_count = sum(
        item["priority"] == "LOW"
        for item in recommendations
    )

    return {

        "total_jobs_analyzed": total_jobs,

        "total_missing_skills":
            len(recommendations),

        "high_priority_count":
            high_priority_count,

        "medium_priority_count":
            medium_priority_count,

        "low_priority_count":
            low_priority_count,

        "recommendations":
            recommendations,

    }