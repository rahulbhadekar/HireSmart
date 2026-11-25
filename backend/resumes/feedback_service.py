from .match_score_service import calculate_match_score
from .missing_skills_service import detect_missing_skills


def get_match_category(score):

    if score is None:
        return "Insufficient job requirements"

    if score >= 90:
        return "Excellent skill match"

    if score >= 75:
        return "Strong skill match"

    if score >= 50:
        return "Moderate skill match"

    if score >= 25:
        return "Limited skill match"

    return "Low skill match"


def generate_resume_feedback(matching_result):

    score = calculate_match_score(matching_result)

    missing_result = detect_missing_skills(
        matching_result
    )

    category = get_match_category(score)

    job_title = matching_result.get(
        "job_title",
        "Target job"
    )

    matched_required = matching_result[
        "matched_required_skills"
    ]

    matched_optional = matching_result[
        "matched_optional_skills"
    ]

    missing_required = missing_result[
        "missing_required_skills"
    ]

    missing_optional = missing_result[
        "missing_optional_skills"
    ]

    strengths = []
    recommendations = []

    # Handle jobs without skill requirements
    if score is None:

        return (
            f"Job: {job_title}\n\n"
            "Assessment: Insufficient job requirements.\n"
            "A meaningful skill match score cannot be "
            "calculated because this job has no "
            "configured skill requirements.\n"
            "Review the job description manually."
        )

    # Identify candidate strengths
    if matched_required:

        strengths.append(
            "Matched required skills: "
            + ", ".join(matched_required)
        )

    if matched_optional:

        strengths.append(
            "Matched optional skills: "
            + ", ".join(matched_optional)
        )

    if not strengths:

        strengths.append(
            "No matching job skills were detected "
            "in the resume."
        )

    # Required skill recommendations
    if missing_required:

        recommendations.append(
            "Prioritize the following required skills: "
            + ", ".join(missing_required)
            + "."
        )

        recommendations.append(
            "If these skills are already known, "
            "highlight genuine experience with them "
            "in the resume."
        )

        recommendations.append(
            "Build practical projects using unfamiliar "
            "required skills to demonstrate experience."
        )

    # Optional skill recommendations
    if missing_optional:

        recommendations.append(
            "Consider learning these optional skills: "
            + ", ".join(missing_optional)
            + "."
        )

    # All requirements matched
    if not missing_required and not missing_optional:

        recommendations.append(
            "All configured job skills were detected "
            "in the resume."
        )

        recommendations.append(
            "Highlight relevant projects, measurable "
            "achievements and practical experience."
        )

    # General recommendation
    recommendations.append(
        "Tailor your resume to the job description "
        "without adding false skills or experience."
    )

    # Generate final feedback
    feedback_lines = [
        f"Job: {job_title}",
        f"Match Score: {score:.2f}%",
        f"Assessment: {category}",
        "",
        "Strengths:",
    ]

    feedback_lines.extend(
        f"- {strength}" for strength in strengths
    )

    feedback_lines.append("")
    feedback_lines.append("Missing Required Skills:")

    feedback_lines.append(
        ", ".join(missing_required)
        if missing_required
        else "None"
    )

    feedback_lines.append("")
    feedback_lines.append("Missing Optional Skills:")

    feedback_lines.append(
        ", ".join(missing_optional)
        if missing_optional
        else "None"
    )

    feedback_lines.append("")
    feedback_lines.append("Recommendations:")

    feedback_lines.extend(
        f"- {recommendation}"
        for recommendation in recommendations
    )

    return "\n".join(feedback_lines)