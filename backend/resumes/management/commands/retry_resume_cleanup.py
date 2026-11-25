from django.core.management.base import BaseCommand

from resumes.models import ResumeCleanupTask
from resumes.cleanup_service import process_resume_cleanup


class Command(BaseCommand):
    help = "Retry pending resume storage cleanup tasks."

    def handle(self, *args, **options):

        pending_tasks = list(
            ResumeCleanupTask.objects.filter(
                completed_at__isnull=True
            ).order_by("created_at").values_list(
                "id", flat=True
            )
        )

        if not pending_tasks:
            self.stdout.write(
                self.style.SUCCESS(
                    "No pending resume cleanup tasks."
                )
            )
            return

        success_count = 0
        failed_count = 0

        for task_id in pending_tasks:

            if process_resume_cleanup(task_id):
                success_count += 1
            else:
                failed_count += 1

        self.stdout.write(
            f"Total tasks: {len(pending_tasks)}"
        )

        self.stdout.write(
            self.style.SUCCESS(
                f"Successful: {success_count}"
            )
        )

        self.stdout.write(
            f"Failed: {failed_count}"
        )