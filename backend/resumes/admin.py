from django.contrib import admin
from .models import Resume, ResumeAnalysis


@admin.register(Resume)
class ResumeAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "candidate",
        "original_filename",
        "is_primary",
        "uploaded_at",
    )

    search_fields = (
        "candidate__user__email",
        "original_filename",
    )

    list_filter = (
        "is_primary",
        "uploaded_at",
    )

    list_select_related = (
        "candidate__user",
    )

    ordering = (
        "-uploaded_at",
    )



@admin.register(ResumeAnalysis)
class ResumeAnalysisAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "resume",
        "job",
        "match_score",
        "analyzed_at",
    )

    search_fields = (
        "resume__original_filename",
        "resume__candidate__user__email",
        "job__title",
    )

    list_filter = (
        "analyzed_at",
    )

    list_select_related = (
        "resume__candidate__user",
        "job",
    )

    ordering = (
        "-analyzed_at",
    )

    readonly_fields = (
        "analyzed_at",
    )