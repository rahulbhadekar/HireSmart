from collections import Counter

from django.db.models import (
    Avg,
    Max,
    Count,
    Q,
)

from .models import Resume, ResumeAnalysis
from .skill_normalizer import normalize_skills
from .serializers import (
    ResumeAnalysisHistorySerializer,
)


def get_resume_dashboard(candidate_id):

    # Fetch candidate resumes
    resumes = Resume.objects.filter(
        candidate_id=candidate_id
    )

    # Fetch all candidate analyses
    analyses = ResumeAnalysis.objects.filter(
        resume__candidate_id=candidate_id
    )

    # Identify job-specific analyses,
    # including historical deleted-job reports
    job_analysis_condition = (
        Q(job_id__isnull=False)
        | Q(match_score__isnull=False)
        | ~Q(ai_feedback="")
    )

    # Calculate analysis statistics
    statistics = analyses.aggregate(

        total_analyses=Count("id"),

        general_analyses=Count(
            "id",
            filter=~job_analysis_condition
        ),

        job_specific_analyses=Count(
            "id",
            filter=job_analysis_condition
        ),

        scored_analyses=Count("match_score"),

        average_match_score=Avg(
            "match_score"
        ),

        highest_match_score=Max(
            "match_score"
        ),
    )

    average_score = statistics[
        "average_match_score"
    ]

    if average_score is not None:

        average_score = round(
            average_score,
            2
        )

    # Calculate frequently missing skills
    missing_skill_counter = Counter()

    for skills in analyses.values_list(
        "missing_skills",
        flat=True
    ).iterator():

        missing_skill_counter.update(
            normalize_skills(skills)
        )

    ranked_missing_skills = sorted(
        missing_skill_counter.items(),
        key=lambda item: (
            -item[1],
            item[0].casefold()
        )
    )

    frequently_missing_skills = [

        {
            "skill": skill,
            "frequency": frequency
        }

        for skill, frequency
        in ranked_missing_skills[:10]
    ]

    # Fetch latest five analysis reports
    recent_analyses = list(
        analyses.select_related(
            "job"
        ).order_by(
            "-analyzed_at",
            "-id"
        )[:5]
    )

    recent_analysis_data = (
        ResumeAnalysisHistorySerializer(
            recent_analyses,
            many=True
        ).data
    )

    latest_analysis = (
        recent_analysis_data[0]
        if recent_analysis_data
        else None
    )

    # Identify primary resume
    primary_resume_id = resumes.filter(
        is_primary=True
    ).values_list(
        "id",
        flat=True
    ).first()

    # Return dashboard summary
    return {

        "total_resumes": resumes.count(),

        "primary_resume_id":
            primary_resume_id,

        "total_analyses":
            statistics["total_analyses"],

        "general_analyses":
            statistics["general_analyses"],

        "job_specific_analyses":
            statistics["job_specific_analyses"],

        "scored_analyses":
            statistics["scored_analyses"],

        "average_match_score":
            average_score,

        "highest_match_score":
            statistics["highest_match_score"],

        "frequently_missing_skills":
            frequently_missing_skills,

        "latest_analysis":
            latest_analysis,

        "recent_analyses":
            recent_analysis_data,
    }