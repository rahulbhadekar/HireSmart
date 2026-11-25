
from django.urls import path

from .views import (
    JobListCreateView,
    JobDetailView,
    JobSkillCreateView,
    JobSkillDetailView,
)


urlpatterns = [

    # Job List and Create API
    path(
        "",
        JobListCreateView.as_view(),
        name="job-list-create"
    ),

    # Job Skill Create API
    path(
        "<int:job_id>/skills/",
        JobSkillCreateView.as_view(),
        name="job-skill-create"
    ),

    # Job Skill Detail, Update and Delete API
    path(
        "<int:job_id>/skills/<int:pk>/",
        JobSkillDetailView.as_view(),
        name="job-skill-detail"
    ),

    # Job Detail, Update and Delete API
    path(
        "<int:pk>/",
        JobDetailView.as_view(),
        name="job-detail"
    ),

]
