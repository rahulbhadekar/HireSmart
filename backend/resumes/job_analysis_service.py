
from django.db import transaction

from .models import ResumeAnalysis
from .analysis_service import analyze_resume
from .job_matching_service import match_resume_with_job
from .match_score_service import calculate_match_score
from .missing_skills_service import detect_missing_skills

from .feedback_service import (
    generate_resume_feedback,
    get_match_category,
)

from .notification_service import (
    send_resume_analysis_notifications,
)


# ==========================================
# Job-Specific Resume Analysis
# ==========================================

def analyze_resume_for_job(resume, job):

    # Extract resume text and skills
    resume_result = analyze_resume(resume)

    extracted_skills = resume_result[
        "extracted_skills"
    ]

    # Match resume with job requirements
    matching_result = match_resume_with_job(
        extracted_skills,
        job
    )

    # Calculate match score
    match_score = calculate_match_score(
        matching_result
    )

    # Detect missing skills
    missing_result = detect_missing_skills(
        matching_result
    )

    # Generate personalized feedback
    feedback = generate_resume_feedback(
        matching_result
    )

    # Return combined analysis
    return {
        "resume_result": resume_result,
        "matching_result": matching_result,
        "missing_result": missing_result,
        "match_score": match_score,
        "match_category": get_match_category(
            match_score
        ),
        "ai_feedback": feedback,
    }


# ==========================================
# Save Job-Specific Resume Analysis
# ==========================================

def save_job_resume_analysis(resume, job):

    result = analyze_resume_for_job(
        resume,
        job
    )

    resume_result = result["resume_result"]

    missing_result = result["missing_result"]

    with transaction.atomic():

        # Save job-specific analysis
        analysis = ResumeAnalysis.objects.create(
            resume=resume,
            job=job,

            extracted_text=resume_result[
                "extracted_text"
            ],

            extracted_skills=resume_result[
                "extracted_skills"
            ],

            missing_skills=missing_result[
                "missing_skills"
            ],

            match_score=result["match_score"],

            ai_feedback=result["ai_feedback"],
        )

        # Generate automatic notifications
        send_resume_analysis_notifications(
            analysis
        )

    return analysis, result
