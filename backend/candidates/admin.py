from django.contrib import admin
from .models import CandidateProfile, CandidateSkill, SavedJob


@admin.register(CandidateProfile)
class CandidateProfileAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "user",
        "phone",
        "location",
        "education",
        "experience_years",
    )

    search_fields = (
        "user__email",
        "location",
        "education",
    )

    list_filter = (
        "location",
        "education",
    )



@admin.register(CandidateSkill)
class CandidateSkillAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "candidate",
        "skill",
        "proficiency",
    )

    search_fields = (
        "candidate__user__email",
        "skill__name",
    )

    list_filter = (
        "proficiency",
        "skill",
    )

    list_select_related = (
        "candidate__user",
        "skill",
    )




@admin.register(SavedJob)
class SavedJobAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "candidate",
        "job",
        "saved_at",
    )

    search_fields = (
        "candidate__user__email",
        "job__title",
    )

    list_filter = (
        "saved_at",
    )

    list_select_related = (
        "candidate__user",
        "job",
    )

    ordering = (
        "-saved_at",
    )