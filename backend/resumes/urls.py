from django.urls import path

from .views import (
    ResumeUploadView,
    ResumeDownloadView,
    ResumeListView,
    ResumeDetailView,
    SetPrimaryResumeView,
    ResumeAnalyzeView,
    ResumeJobAnalyzeView,
    RecommendedJobsView,
    ResumeAnalysisHistoryView,
    ResumeAnalysisDetailView,
    ResumeDashboardView,
    ResumeSkillGapView,
    ResumeImprovementSuggestionsView,
)


urlpatterns = [

    path(
        "dashboard/",
        ResumeDashboardView.as_view(),
        name="resume-dashboard"
    ),

    path(
        "skill-gap/",
        ResumeSkillGapView.as_view(),
        name="resume-skill-gap"
    ),

    path(
        "upload/",
        ResumeUploadView.as_view(),
        name="resume-upload"
    ),

    path(
        "my-resumes/",
        ResumeListView.as_view(),
        name="resume-list"
    ),

    path(
        "<int:pk>/",
        ResumeDetailView.as_view(),
        name="resume-detail"
    ),

    path(
        "<int:pk>/download/",
        ResumeDownloadView.as_view(),
        name="resume-download"
    ),

    path(
        "<int:pk>/set-primary/",
        SetPrimaryResumeView.as_view(),
        name="resume-set-primary"
    ),

    path(
        "<int:pk>/analyze/",
        ResumeAnalyzeView.as_view(),
        name="resume-analyze"
    ),

    path(
        "<int:pk>/analyze-job/",
        ResumeJobAnalyzeView.as_view(),
        name="resume-analyze-job"
    ),

    path(
        "<int:pk>/recommended-jobs/",
        RecommendedJobsView.as_view(),
        name="resume-recommended-jobs"
    ),

    path(
        "<int:pk>/analysis-history/",
        ResumeAnalysisHistoryView.as_view(),
        name="resume-analysis-history"
    ),

    path(
        "<int:pk>/analysis-history/<int:analysis_id>/",
        ResumeAnalysisDetailView.as_view(),
        name="resume-analysis-detail"
    ),

    path(
        "<int:pk>/improvement-suggestions/",
        ResumeImprovementSuggestionsView.as_view(),
        name="resume-improvement-suggestions"
    ),

]