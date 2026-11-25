
from django.urls import path

from .views import (
    RecruiterProfileView,
    RecruiterDashboardView,
)


urlpatterns = [

    # ==========================================
    # Recruiter Profile API
    # ==========================================

    path(
        "profile/",
        RecruiterProfileView.as_view(),
        name="recruiter-profile"
    ),

    # ==========================================
    # Step 253 - Recruiter Dashboard API
    # ==========================================

    path(
        "dashboard/",
        RecruiterDashboardView.as_view(),
        name="recruiter-dashboard"
    ),

]
