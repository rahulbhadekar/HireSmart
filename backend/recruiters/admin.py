from django.contrib import admin
from .models import RecruiterProfile


@admin.register(RecruiterProfile)
class RecruiterProfileAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "user",
        "company",
        "designation",
        "is_verified",
    )

    search_fields = (
        "user__email",
        "company__name",
        "designation",
    )

    list_filter = (
        "is_verified",
        "company",
    )

    list_select_related = (
        "user",
        "company",
    )