
from django.urls import path

from .views import (
    ApplicationCreateView,
    CandidateApplicationListView,
    CandidateApplicationDetailView,
    CandidateApplicationWithdrawView,
    RecruiterApplicationListView,
    RecruiterApplicationDetailView,
    RecruiterApplicationStatusUpdateView,
    CandidateMyApplicationsView,
)


urlpatterns = [

    # ==========================================
    # Candidate Job Apply API
    # ==========================================

    path(
        "apply/",
        ApplicationCreateView.as_view(),
        name="application-create"
    ),

    # ==========================================
    # Candidate My Applications List API
    # ==========================================

    path(
        "my-applications/",
        CandidateApplicationListView.as_view(),
        name="candidate-my-applications"
    ),

    # ==========================================
    # Candidate My Applications Dashboard API
    # Step 249
    # ==========================================

    path(
        "my-applications/dashboard/",
        CandidateMyApplicationsView.as_view(),
        name="candidate-my-applications-dashboard"
    ),

    # ==========================================
    # Candidate Application Detail API
    # ==========================================

    path(
        "my-applications/<int:pk>/",
        CandidateApplicationDetailView.as_view(),
        name="candidate-application-detail"
    ),

    # ==========================================
    # Candidate Application Withdrawal API
    # ==========================================

    path(
        "my-applications/<int:pk>/withdraw/",
        CandidateApplicationWithdrawView.as_view(),
        name="candidate-application-withdraw"
    ),

    # ==========================================
    # Recruiter Applications List API
    # ==========================================

    path(
        "recruiter/",
        RecruiterApplicationListView.as_view(),
        name="recruiter-applications"
    ),

    # ==========================================
    # Recruiter Application Detail API
    # ==========================================

    path(
        "recruiter/<int:pk>/",
        RecruiterApplicationDetailView.as_view(),
        name="recruiter-application-detail"
    ),

    # ==========================================
    # Recruiter Application Status Update API
    # ==========================================

    path(
        "recruiter/<int:pk>/status/",
        RecruiterApplicationStatusUpdateView.as_view(),
        name="recruiter-application-status-update"
    ),

]
