
from django.db.models import Count
from django.shortcuts import get_object_or_404

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import (
    NotFound,
    ValidationError,
)

from accounts.permissions import IsRecruiter
from jobs.models import Job

from .models import RecruiterProfile

from .matching_serializers import (
    MatchingJobSerializer,
    JobMatchingReportSerializer,
    CandidateMatchingResultSerializer,
)

from .services.candidate_ranking_service import (
    get_job_candidate_rankings,
    get_candidate_match_details,
)


# ==========================================
# Base Matching API View
# ==========================================

class BaseMatchingAPIView(APIView):

    permission_classes = [
        IsAuthenticated,
        IsRecruiter,
    ]

    http_method_names = [
        "get",
        "head",
        "options",
    ]

    # Verify authenticated recruiter profile.

    def get_recruiter(self):

        return get_object_or_404(
            RecruiterProfile.objects.select_related(
                "user",
                "company",
            ),
            user=self.request.user,
            user__is_active=True,
        )

    # Return only jobs owned by this recruiter.

    def get_owned_jobs(self):

        recruiter = self.get_recruiter()

        return Job.objects.filter(
            recruiter_id=recruiter.user_id,
        ).select_related(
            "company",
            "recruiter",
        )

    # Prevent unauthorized job access.

    def get_owned_job(self, job_id):

        return get_object_or_404(
            self.get_owned_jobs(),
            pk=job_id,
        )

    # Prevent caching of matching information.

    def finalize_response(
        self,
        request,
        response,
        *args,
        **kwargs,
    ):

        response = super().finalize_response(
            request,
            response,
            *args,
            **kwargs,
        )

        response["Cache-Control"] = "private, no-store"

        return response


# ==========================================
# API 1 - Recruiter Matching Jobs
# ==========================================

class MatchingJobListView(BaseMatchingAPIView):

    def get(self, request):

        jobs = self.get_owned_jobs().annotate(
            total_applicants=Count("applications"),
        ).order_by(
            "-created_at",
            "-id",
        )

        serializer = MatchingJobSerializer(
            jobs,
            many=True,
        )

        return Response({

            "message": (
                "Matching jobs retrieved successfully."
            ),

            "total_jobs": len(serializer.data),

            "jobs": serializer.data,
        })


# ==========================================
# API 2 - Complete Job Matching Report
# ==========================================

class JobMatchingReportView(BaseMatchingAPIView):

    def get(self, request, job_id):

        job = self.get_owned_job(job_id)

        if (
            job.max_experience is not None
            and job.max_experience < job.min_experience
        ):

            raise ValidationError({
                "detail": "Invalid job experience requirements."
            })

        try:

            report = get_job_candidate_rankings(
                job,
                request.user,
            )

        except PermissionError:

            raise NotFound(
                "Job not found."
            )

        serializer = JobMatchingReportSerializer(
            report
        )

        return Response({

            "message": (
                "Candidate matching report "
                "retrieved successfully."
            ),

            **serializer.data,
        })


# ==========================================
# API 3 - Individual Candidate Match Details
# ==========================================

class CandidateMatchDetailsView(BaseMatchingAPIView):

    def get(
        self,
        request,
        job_id,
        candidate_id,
    ):

        job = self.get_owned_job(job_id)

        if (
            job.max_experience is not None
            and job.max_experience < job.min_experience
        ):

            raise ValidationError({
                "detail": "Invalid job experience requirements."
            })

        try:

            result = get_candidate_match_details(
                job,
                request.user,
                candidate_id,
            )

        except PermissionError:

            raise NotFound(
                "Applicant not found."
            )

        except LookupError:

            raise NotFound(
                "Applicant not found for this job."
            )

        serializer = CandidateMatchingResultSerializer(
            result
        )

        return Response({

            "message": (
                "Candidate match details "
                "retrieved successfully."
            ),

            "job_id": job.id,

            "job_title": job.title,

            "candidate": serializer.data,
        })
