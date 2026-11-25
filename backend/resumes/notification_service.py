
import logging

from django.db import transaction
from django.utils import timezone

from notifications.models import Notification
from notifications.services import (
    notify_resume_analysis_completed,
    notify_job_recommendations,
)

from candidates.models import CandidateProfile

from .recommendation_service import recommend_jobs


logger = logging.getLogger(__name__)


def send_resume_analysis_notifications(analysis):

    user = analysis.resume.candidate.user

    # Notify candidate about completed analysis
    notify_resume_analysis_completed(user)

    # Check available job recommendations
    try:

        with transaction.atomic():

            recommendations = recommend_jobs(
                resume_analysis=analysis
            )

            # Do not notify when no matching jobs exist
            if not recommendations:
                return

            # Serialize recommendation notification checks
            CandidateProfile.objects.select_for_update().get(
                pk=analysis.resume.candidate_id
            )

            # Prevent repeated recommendation alerts
            already_notified = Notification.objects.filter(
                user=user,
                title="New Job Recommendations",
                notification_type=(
                    Notification.NotificationType.GENERAL
                ),
                created_at__date=timezone.localdate(),
            ).exists()

            if not already_notified:

                notify_job_recommendations(user)

    except Exception:

        logger.exception(
            "Recommendation notification failed "
            "for analysis %s",
            analysis.id,
        )
