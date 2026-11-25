
"""
URL configuration for HireSmart project.
"""

from django.contrib import admin
from django.urls import path, include

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)


urlpatterns = [

    # Django Admin Panel

    path(
        "admin/",
        admin.site.urls
    ),

    # Authentication APIs

    path(
        "api/auth/",
        include("accounts.urls")
    ),

    # JWT Login API

    path(
        "api/auth/login/",
        TokenObtainPairView.as_view(),
        name="token_obtain_pair"
    ),

    # JWT Refresh Token API

    path(
        "api/auth/token/refresh/",
        TokenRefreshView.as_view(),
        name="token_refresh"
    ),

    # Candidate APIs

    path(
        "api/candidates/",
        include("candidates.urls")
    ),

    # Master Skills API

    path(
        "api/skills/",
        include("skills.urls")
    ),

    # Recruiter APIs

    path(
        "api/recruiters/",
        include("recruiters.urls")
    ),

    # Company APIs

    path(
        "api/companies/",
        include("companies.urls")
    ),

    # Job APIs

    path(
        "api/jobs/",
        include("jobs.urls")
    ),

    # Application APIs

    path(
        "api/applications/",
        include("applications.urls")
    ),

    # Resume Management APIs

    path(
        "api/resumes/",
        include("resumes.urls")
    ),

    # ======================================
    # Step 250 - Notification APIs
    # ======================================

    path(
        "api/notifications/",
        include("notifications.urls")
    ),

]

# Step 265 - Contact Us API
urlpatterns += [
    path(
        "api/contact/",
        include("contacts.urls")
    ),
]
