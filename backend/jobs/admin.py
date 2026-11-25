from django.contrib import admin
from .models import Job, JobSkill


@admin.register(Job)
class JobAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "title",
        "company",
        "recruiter",
        "job_type",
        "work_mode",
        "status",
        "created_at",
    )

    search_fields = (
        "title",
        "company__name",
        "recruiter__email",
        "location",
    )

    list_filter = (
        "job_type",
        "work_mode",
        "status",
        "created_at",
    )

    list_select_related = (
        "company",
        "recruiter",
    )

    ordering = (
        "-created_at",
    )



@admin.register(JobSkill)
class JobSkillAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "job",
        "skill",
        "is_required",
    )

    search_fields = (
        "job__title",
        "skill__name",
    )

    list_filter = (
        "is_required",
        "skill",
    )

    list_select_related = (
        "job",
        "skill",
    )