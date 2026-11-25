import logging

from django.db.models import F
from django.utils import timezone

from .models import ResumeCleanupTask
from .storage import delete_resume


logger = logging.getLogger(__name__)


def process_resume_cleanup(task_id):

    task = ResumeCleanupTask.objects.filter(
        pk=task_id,
        completed_at__isnull=True
    ).first()

    if task is None:
        return True

    ResumeCleanupTask.objects.filter(
        pk=task_id
    ).update(
        attempts=F("attempts") + 1
    )

    try:

        delete_resume(task.storage_path)

    except Exception:

        ResumeCleanupTask.objects.filter(
            pk=task_id,
            completed_at__isnull=True
        ).update(
            last_error="Supabase file deletion failed."
        )

        logger.exception(
            "Resume cleanup failed for task %s",
            task_id
        )

        return False

    ResumeCleanupTask.objects.filter(
        pk=task_id
    ).update(
        completed_at=timezone.now(),
        last_error=""
    )

    return True