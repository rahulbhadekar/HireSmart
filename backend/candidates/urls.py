
from django.urls import path

from .views import (
    CandidateProfileView,
    CandidateSkillListCreateView,
    CandidateSkillDetailView,
    CandidateDashboardView,
    CandidateEducationListCreateView,
    CandidateEducationDetailView,
    CandidateExperienceListCreateView,
    CandidateExperienceDetailView,
    CandidateSavedJobsView,
    CandidateUnsaveJobView,
)

from .settings_views import (
    CandidateSettingsView,
    CandidateAccountSettingsView,
    CandidateChangePasswordView,
    CandidateNotificationSettingsView,
    CandidateAppearanceSettingsView,
    CandidatePrivacySettingsView,
    CandidateDeactivateAccountView,
)


urlpatterns = [

    # ==========================================
    # Candidate Dashboard API
    # ==========================================

    path(
        "dashboard/",
        CandidateDashboardView.as_view(),
        name="candidate-dashboard",
    ),

    # ==========================================
    # Candidate Profile API
    # ==========================================

    path(
        "profile/",
        CandidateProfileView.as_view(),
        name="candidate-profile",
    ),

    # ==========================================
    # Candidate Skills API
    # ==========================================

    path(
        "skills/",
        CandidateSkillListCreateView.as_view(),
        name="candidate-skills",
    ),

    path(
        "skills/<int:pk>/",
        CandidateSkillDetailView.as_view(),
        name="candidate-skill-detail",
    ),

    # ==========================================
    # Candidate Education API
    # ==========================================

    path(
        "education/",
        CandidateEducationListCreateView.as_view(),
        name="candidate-education",
    ),

    path(
        "education/<int:pk>/",
        CandidateEducationDetailView.as_view(),
        name="candidate-education-detail",
    ),

    # ==========================================
    # Candidate Experience API
    # ==========================================

    path(
        "experience/",
        CandidateExperienceListCreateView.as_view(),
        name="candidate-experience",
    ),

    path(
        "experience/<int:pk>/",
        CandidateExperienceDetailView.as_view(),
        name="candidate-experience-detail",
    ),

    # ==========================================
    # Step 248 - Candidate Saved Jobs API
    # ==========================================

    path(
        "saved-jobs/",
        CandidateSavedJobsView.as_view(),
        name="candidate-saved-jobs",
    ),

    path(
        "saved-jobs/<int:job_id>/",
        CandidateUnsaveJobView.as_view(),
        name="candidate-unsave-job",
    ),

    # ==========================================
    # Step 251 - Candidate Settings Overview
    # ==========================================

    path(
        "settings/",
        CandidateSettingsView.as_view(),
        name="candidate-settings",
    ),

    # ==========================================
    # Step 251.6 - Account Settings
    # ==========================================

    path(
        "settings/account/",
        CandidateAccountSettingsView.as_view(),
        name="candidate-account-settings",
    ),

    # ==========================================
    # Step 251.7 - Change Password
    # ==========================================

    path(
        "settings/change-password/",
        CandidateChangePasswordView.as_view(),
        name="candidate-change-password",
    ),

    # ==========================================
    # Step 251.8 - Notification Preferences
    # ==========================================

    path(
        "settings/notifications/",
        CandidateNotificationSettingsView.as_view(),
        name="candidate-notification-settings",
    ),

    # ==========================================
    # Step 251 - Appearance Preferences
    # ==========================================

    path(
        "settings/appearance/",
        CandidateAppearanceSettingsView.as_view(),
        name="candidate-appearance-settings",
    ),

    # ==========================================
    # Step 251.9 - Privacy Settings
    # Reserved until privacy enforcement
    # ==========================================

    path(
        "settings/privacy/",
        CandidatePrivacySettingsView.as_view(),
        name="candidate-privacy-settings",
    ),

    # ==========================================
    # Step 251.10 - Account Deactivation
    # ==========================================

    path(
        "settings/deactivate/",
        CandidateDeactivateAccountView.as_view(),
        name="candidate-deactivate-account",
    ),

]
