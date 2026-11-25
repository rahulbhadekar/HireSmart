
from django.urls import path

from .matching_views import (
    MatchingJobListView,
    JobMatchingReportView,
    CandidateMatchDetailsView,
)


urlpatterns = [

    # Recruiter's available jobs.

    path(
        "jobs/",
        MatchingJobListView.as_view(),
        name="matching-job-list",
    ),

    # Complete job matching report.

    path(
        "jobs/<int:job_id>/",
        JobMatchingReportView.as_view(),
        name="matching-job-report",
    ),

    # Individual candidate matching details.

    path(
        "jobs/<int:job_id>/candidates/<int:candidate_id>/",
        CandidateMatchDetailsView.as_view(),
        name="matching-candidate-details",
    ),
]
