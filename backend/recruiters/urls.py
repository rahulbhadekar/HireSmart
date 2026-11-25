
from django.urls import path, include

from .views import (
    RecruiterProfileView,
    RecruiterDashboardView,
)


urlpatterns = [

    # ==========================================
    # Step 254 - Recruiter Profile API
    # ==========================================

    path(
        "profile/",
        RecruiterProfileView.as_view(),
        name="recruiter-profile",
    ),

    # ==========================================
    # Step 253 - Recruiter Dashboard API
    # ==========================================

    path(
        "dashboard/",
        RecruiterDashboardView.as_view(),
        name="recruiter-dashboard",
    ),

    # ==========================================
    # Step 259 - AI Candidate Matching APIs
    # ==========================================

    path(
        "matching/",
        include("recruiters.matching_urls"),
    ),
]
