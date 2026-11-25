from django.db import models

# Create your models here.
from django.db import models


class ContactMessage(models.Model):

    class Category(models.TextChoices):
        GENERAL = "GENERAL", "General Inquiry"
        CANDIDATE = "CANDIDATE", "Candidate Support"
        RECRUITER = "RECRUITER", "Recruiter Support"
        TECHNICAL = "TECHNICAL", "Technical Support"
        FEEDBACK = "FEEDBACK", "Feedback"
        OTHER = "OTHER", "Other"

    class Status(models.TextChoices):
        NEW = "NEW", "New"
        IN_PROGRESS = "IN_PROGRESS", "In Progress"
        RESOLVED = "RESOLVED", "Resolved"

    full_name = models.CharField(max_length=120)

    email = models.EmailField(max_length=254)

    category = models.CharField(
        max_length=20,
        choices=Category.choices,
        default=Category.GENERAL
    )

    subject = models.CharField(max_length=200)

    message = models.TextField(max_length=3000)

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.NEW
    )

    admin_notes = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]

        indexes = [
            models.Index(fields=["status", "-created_at"]),
            models.Index(fields=["category", "-created_at"]),
        ]

    def __str__(self):
        return f"{self.subject} - {self.full_name}"