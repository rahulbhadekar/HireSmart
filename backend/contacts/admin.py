from django.contrib import admin

from .models import ContactMessage


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "full_name",
        "email",
        "subject",
        "category",
        "status",
        "created_at",
    )

    list_filter = (
        "status",
        "category",
        "created_at",
    )

    search_fields = (
        "full_name",
        "email",
        "subject",
        "message",
    )

    readonly_fields = (
        "full_name",
        "email",
        "category",
        "subject",
        "message",
        "created_at",
        "updated_at",
    )

    list_per_page = 25

    ordering = ("-created_at",)

    date_hierarchy = "created_at"

    fieldsets = (

        (
            "Sender Information",
            {
                "fields": (
                    "full_name",
                    "email",
                )
            },
        ),

        (
            "Inquiry Details",
            {
                "fields": (
                    "category",
                    "subject",
                    "message",
                )
            },
        ),

        (
            "Message Management",
            {
                "fields": (
                    "status",
                    "admin_notes",
                )
            },
        ),

        (
            "Timestamps",
            {
                "fields": (
                    "created_at",
                    "updated_at",
                )
            },
        ),

    )

    def has_add_permission(self, request):
        return False