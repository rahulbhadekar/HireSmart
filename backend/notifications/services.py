
from notifications.models import Notification
from candidates.models import CandidateSettings


# ==========================================
# Step 251.8 - Notification Preferences
# ==========================================

NOTIFICATION_PREFERENCE_FIELDS = {
    "application": "application_notifications",
    "resume_analysis": "resume_analysis_notifications",
    "job_recommendation": "job_recommendation_notifications",
}


def is_notification_enabled(user, category):

    if not user.is_active:
        return False

    if user.role != "CANDIDATE":
        return True

    preference_field = (
        NOTIFICATION_PREFERENCE_FIELDS.get(category)
    )

    if preference_field is None:
        return True

    preference = (
        CandidateSettings.objects
        .filter(candidate__user=user)
        .values_list(preference_field, flat=True)
        .first()
    )

    # Existing candidates without settings records
    # retain the default enabled behavior.

    if preference is None:
        return True

    return preference


# ==========================================
# Step 250.12 - Notification Service
# ==========================================

def create_notification(
    *,
    user,
    title,
    message,
    notification_type=Notification.NotificationType.GENERAL,
    category=None,
):

    if not is_notification_enabled(user, category):
        return None

    return Notification.objects.create(
        user=user,
        title=title,
        message=message,
        notification_type=notification_type,
        is_read=False,
    )


# ==========================================
# Application Submitted Notification
# ==========================================

def notify_application_submitted(application):

    job_title = application.job.title
    company_name = application.job.company.name

    return create_notification(
        user=application.candidate.user,

        title="Application Submitted",

        message=(
            f"Your application for the {job_title} "
            f"position at {company_name} has been "
            f"submitted successfully."
        ),

        notification_type=(
            Notification.NotificationType.APPLICATION
        ),

        category="application",
    )


# ==========================================
# Application Status Update Notification
# ==========================================

def notify_application_status_changed(
    application,
    previous_status,
):

    current_status = application.status

    # Prevent duplicate notifications.

    if previous_status == current_status:
        return None

    job_title = application.job.title
    company_name = application.job.company.name

    notification_data = {

        "REVIEWING": {
            "title": "Application Under Review",

            "message": (
                f"Your application for the {job_title} "
                f"position at {company_name} is now "
                f"under review."
            ),

            "type": (
                Notification.NotificationType.APPLICATION
            ),
        },

        "SHORTLISTED": {
            "title": "Application Shortlisted",

            "message": (
                f"Congratulations! Your application for "
                f"the {job_title} position at "
                f"{company_name} has been shortlisted."
            ),

            "type": (
                Notification.NotificationType.SHORTLISTED
            ),
        },

        "REJECTED": {
            "title": "Application Status Update",

            "message": (
                f"Your application for the {job_title} "
                f"position at {company_name} was not "
                f"selected. Keep exploring new opportunities."
            ),

            "type": (
                Notification.NotificationType.REJECTED
            ),
        },

        "HIRED": {
            "title": "Congratulations! You're Hired",

            "message": (
                f"Congratulations! You have been selected "
                f"for the {job_title} position at "
                f"{company_name}."
            ),

            "type": (
                Notification.NotificationType.HIRED
            ),
        },
    }

    data = notification_data.get(current_status)

    if data is None:
        return None

    return create_notification(
        user=application.candidate.user,
        title=data["title"],
        message=data["message"],
        notification_type=data["type"],
        category="application",
    )


# ==========================================
# Resume Analysis Notification
# ==========================================

def notify_resume_analysis_completed(user):

    return create_notification(
        user=user,

        title="Resume Analysis Completed",

        message=(
            "Your resume analysis has been completed. "
            "View your analysis report to discover "
            "strengths and improvement opportunities."
        ),

        notification_type=(
            Notification.NotificationType.GENERAL
        ),

        category="resume_analysis",
    )


# ==========================================
# Job Recommendation Notification
# ==========================================

def notify_job_recommendations(user):

    return create_notification(
        user=user,

        title="New Job Recommendations",

        message=(
            "New job recommendations are available "
            "based on your profile and skills. "
            "Explore your recommended opportunities."
        ),

        notification_type=(
            Notification.NotificationType.GENERAL
        ),

        category="job_recommendation",
    )
