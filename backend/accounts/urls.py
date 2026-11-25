
from django.urls import path

from .views import (
    CandidateRegistrationView,
    RecruiterRegistrationView,
    CandidateDashboardView,
    RecruiterDashboardView,
    CurrentUserProfileView,
)


urlpatterns = [

    # Candidate Registration API
    path(
        "register/candidate/",
        CandidateRegistrationView.as_view(),
        name="candidate-register",
    ),

    # Recruiter Registration API
    path(
        "register/recruiter/",
        RecruiterRegistrationView.as_view(),
        name="recruiter-register",
    ),

    # Candidate Protected Dashboard API
    path(
        "candidate/dashboard/",
        CandidateDashboardView.as_view(),
        name="candidate-dashboard",
    ),

    # Recruiter Protected Dashboard API
    path(
        "recruiter/dashboard/",
        RecruiterDashboardView.as_view(),
        name="recruiter-dashboard",
    ),

    # Current Logged-in User API
    path(
        "me/",
        CurrentUserProfileView.as_view(),
        name="current-user",
    ),

]
