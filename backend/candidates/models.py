
from django.conf import settings
from django.db import models

from skills.models import Skill
from jobs.models import Job


# ==========================================
# Candidate Profile Model
# ==========================================

class CandidateProfile(models.Model):

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="candidate_profile",
    )

    phone = models.CharField(
        max_length=15,
        blank=True,
    )

    location = models.CharField(
        max_length=150,
        blank=True,
    )

    headline = models.CharField(
        max_length=220,
        blank=True,
    )

    education = models.CharField(
        max_length=255,
        blank=True,
    )

    experience_years = models.DecimalField(
        max_digits=4,
        decimal_places=1,
        default=0,
    )

    bio = models.TextField(
        blank=True,
    )

    portfolio_url = models.URLField(
        blank=True,
    )

    linkedin_url = models.URLField(
        blank=True,
    )

    github_url = models.URLField(
        blank=True,
    )

    def __str__(self):
        return f"{self.user.email} - Candidate"


# ==========================================
# Candidate Skill Model
# ==========================================

class CandidateSkill(models.Model):

    candidate = models.ForeignKey(
        CandidateProfile,
        on_delete=models.CASCADE,
        related_name="candidate_skills",
    )

    skill = models.ForeignKey(
        Skill,
        on_delete=models.CASCADE,
        related_name="candidate_skills",
    )

    proficiency = models.CharField(
        max_length=50,
        blank=True,
    )

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["candidate", "skill"],
                name="unique_candidate_skill",
            )
        ]

    def __str__(self):
        return (
            f"{self.candidate.user.email} "
            f"- {self.skill.name}"
        )


# ==========================================
# Candidate Saved Jobs Model
# ==========================================

class SavedJob(models.Model):

    candidate = models.ForeignKey(
        CandidateProfile,
        on_delete=models.CASCADE,
        related_name="saved_jobs",
    )

    job = models.ForeignKey(
        Job,
        on_delete=models.CASCADE,
        related_name="saved_by_candidates",
    )

    saved_at = models.DateTimeField(
        auto_now_add=True,
    )

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["candidate", "job"],
                name="unique_candidate_saved_job",
            )
        ]

    def __str__(self):
        return (
            f"{self.candidate.user.email} "
            f"- {self.job.title}"
        )


# ==========================================
# Candidate Education Model
# Step 240 - Education Management
# ==========================================

class CandidateEducation(models.Model):

    candidate = models.ForeignKey(
        CandidateProfile,
        on_delete=models.CASCADE,
        related_name="educations",
    )

    institution = models.CharField(
        max_length=255,
    )

    degree = models.CharField(
        max_length=150,
    )

    field_of_study = models.CharField(
        max_length=150,
        blank=True,
    )

    start_year = models.PositiveSmallIntegerField()

    end_year = models.PositiveSmallIntegerField(
        null=True,
        blank=True,
    )

    grade = models.CharField(
        max_length=50,
        blank=True,
    )

    description = models.TextField(
        blank=True,
    )

    class Meta:
        ordering = ["-start_year", "-id"]

    def __str__(self):
        return (
            f"{self.degree} - "
            f"{self.institution}"
        )


# ==========================================
# Candidate Experience Model
# Step 241 - Experience Management
# ==========================================

class CandidateExperience(models.Model):

    EMPLOYMENT_TYPES = [
        ("FULL_TIME", "Full-time"),
        ("PART_TIME", "Part-time"),
        ("INTERNSHIP", "Internship"),
        ("CONTRACT", "Contract"),
        ("FREELANCE", "Freelance"),
        ("SELF_EMPLOYED", "Self-employed"),
        ("APPRENTICESHIP", "Apprenticeship"),
    ]

    candidate = models.ForeignKey(
        CandidateProfile,
        on_delete=models.CASCADE,
        related_name="experiences",
    )

    company_name = models.CharField(
        max_length=255,
    )

    job_title = models.CharField(
        max_length=150,
    )

    employment_type = models.CharField(
        max_length=20,
        choices=EMPLOYMENT_TYPES,
        blank=True,
    )

    location = models.CharField(
        max_length=150,
        blank=True,
    )

    start_date = models.DateField()

    end_date = models.DateField(
        null=True,
        blank=True,
    )

    is_current = models.BooleanField(
        default=False,
    )

    description = models.TextField(
        blank=True,
    )

    class Meta:
        ordering = [
            "-start_date",
            "-id",
        ]

    def __str__(self):
        return (
            f"{self.job_title} - "
            f"{self.company_name}"
        )


# ==========================================
# Candidate Settings Model
# Step 251 - Candidate Settings
# ==========================================

class CandidateSettings(models.Model):

    class Theme(models.TextChoices):

        LIGHT = "LIGHT", "Light"
        DARK = "DARK", "Dark"
        SYSTEM = "SYSTEM", "System"

    candidate = models.OneToOneField(
        CandidateProfile,
        on_delete=models.CASCADE,
        related_name="settings",
    )

    # Notification Preferences

    application_notifications = models.BooleanField(
        default=True,
    )

    resume_analysis_notifications = models.BooleanField(
        default=True,
    )

    job_recommendation_notifications = models.BooleanField(
        default=True,
    )

    # Appearance Preferences

    theme = models.CharField(
        max_length=10,
        choices=Theme.choices,
        default=Theme.SYSTEM,
    )

    # Privacy Preferences

    profile_visibility = models.BooleanField(
        default=True,
    )

    # Timestamps

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    updated_at = models.DateTimeField(
        auto_now=True,
    )

    class Meta:
        verbose_name = "Candidate Settings"
        verbose_name_plural = "Candidate Settings"

    def __str__(self):
        return f"{self.candidate.user.email} - Settings"
