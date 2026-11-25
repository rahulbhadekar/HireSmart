from django.db import models
from candidates.models import CandidateProfile
from jobs.models import Job


# ==========================================
# Resume Model
# ==========================================

class Resume(models.Model):

    candidate = models.ForeignKey(
        CandidateProfile,
        on_delete=models.CASCADE,
        related_name="resumes"
    )

    storage_path = models.CharField(
        max_length=500
    )

    original_filename = models.CharField(
        max_length=255
    )

    is_primary = models.BooleanField(
        default=False
    )

    uploaded_at = models.DateTimeField(
        auto_now_add=True
    )

    class Meta:

        constraints = [
            models.UniqueConstraint(
                fields=["candidate"],
                condition=models.Q(is_primary=True),
                name="unique_primary_resume_per_candidate"
            )
        ]

    def __str__(self):
        return f"{self.candidate.user.email} - {self.original_filename}"


# ==========================================
# Resume Analysis Model
# ==========================================

class ResumeAnalysis(models.Model):

    resume = models.ForeignKey(
        Resume,
        on_delete=models.CASCADE,
        related_name="analyses"
    )

    job = models.ForeignKey(
        Job,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="resume_analyses"
    )

    extracted_text = models.TextField(
        blank=True
    )

    extracted_skills = models.JSONField(
        default=list,
        blank=True
    )

    missing_skills = models.JSONField(
        default=list,
        blank=True
    )

    match_score = models.FloatField(
        null=True,
        blank=True
    )

    ai_feedback = models.TextField(
        blank=True
    )

    analyzed_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return f"Analysis - {self.resume.original_filename}"

class ResumeCleanupTask(models.Model):

    storage_path = models.CharField(
        max_length=500,
        unique=True
    )

    attempts = models.PositiveIntegerField(default=0)

    last_error = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    completed_at = models.DateTimeField(
        null=True,
        blank=True
    )

    def __str__(self):
        return f"Cleanup Task - {self.id}"