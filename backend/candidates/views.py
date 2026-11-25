
from django.shortcuts import get_object_or_404
from django.db import IntegrityError, transaction

from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.exceptions import ValidationError

from accounts.permissions import IsCandidate

from jobs.models import Job

from .models import (
    CandidateProfile,
    CandidateSkill,
    CandidateEducation,
    CandidateExperience,
    SavedJob,
)

from .serializers import (
    CandidateProfileSerializer,
    CandidateSkillSerializer,
    CandidateEducationSerializer,
    CandidateExperienceSerializer,
    SavedJobSerializer,
)

from .services.dashboard_service import (
    get_candidate_dashboard,
)


# ==========================================
# Candidate Profile API
# ==========================================

class CandidateProfileView(
    generics.RetrieveUpdateAPIView
):

    serializer_class = CandidateProfileSerializer

    permission_classes = [
        IsAuthenticated,
        IsCandidate,
    ]

    http_method_names = [
        "get",
        "patch",
        "head",
        "options",
    ]

    def get_object(self):

        return get_object_or_404(
            CandidateProfile.objects.select_related(
                "user"
            ),
            user=self.request.user,
        )


# ==========================================
# Candidate Skills - List & Create
# ==========================================

class CandidateSkillListCreateView(
    generics.ListCreateAPIView
):

    serializer_class = CandidateSkillSerializer

    permission_classes = [
        IsAuthenticated,
        IsCandidate,
    ]

    def get_queryset(self):

        return CandidateSkill.objects.filter(
            candidate__user=self.request.user
        ).select_related("skill")

    def perform_create(self, serializer):

        candidate_profile = get_object_or_404(
            CandidateProfile,
            user=self.request.user,
        )

        serializer.save(
            candidate=candidate_profile
        )


# ==========================================
# Candidate Skills - Detail, Update, Delete
# ==========================================

class CandidateSkillDetailView(
    generics.RetrieveUpdateDestroyAPIView
):

    serializer_class = CandidateSkillSerializer

    permission_classes = [
        IsAuthenticated,
        IsCandidate,
    ]

    http_method_names = [
        "get",
        "patch",
        "delete",
        "head",
        "options",
    ]

    def get_queryset(self):

        return CandidateSkill.objects.filter(
            candidate__user=self.request.user
        ).select_related("skill")


# ==========================================
# Candidate Dashboard API
# ==========================================

class CandidateDashboardView(APIView):

    permission_classes = [
        IsAuthenticated,
        IsCandidate,
    ]

    def get(self, request):

        candidate = get_object_or_404(
            CandidateProfile.objects.select_related(
                "user"
            ),
            user=request.user,
        )

        dashboard = get_candidate_dashboard(
            candidate
        )

        response = Response({
            "message": (
                "Candidate dashboard retrieved "
                "successfully."
            ),
            "dashboard": dashboard,
        })

        response["Cache-Control"] = (
            "private, no-store"
        )

        return response


# ==========================================
# Candidate Education - List & Create
# Step 240 - Education Management
# ==========================================

class CandidateEducationListCreateView(
    generics.ListCreateAPIView
):

    serializer_class = CandidateEducationSerializer

    permission_classes = [
        IsAuthenticated,
        IsCandidate,
    ]

    http_method_names = [
        "get",
        "post",
        "head",
        "options",
    ]

    def get_queryset(self):

        return CandidateEducation.objects.filter(
            candidate__user=self.request.user
        )

    def perform_create(self, serializer):

        candidate_profile = get_object_or_404(
            CandidateProfile,
            user=self.request.user,
        )

        serializer.save(
            candidate=candidate_profile
        )


# ==========================================
# Candidate Education - Detail, Update, Delete
# Step 240 - Education Management
# ==========================================

class CandidateEducationDetailView(
    generics.RetrieveUpdateDestroyAPIView
):

    serializer_class = CandidateEducationSerializer

    permission_classes = [
        IsAuthenticated,
        IsCandidate,
    ]

    http_method_names = [
        "get",
        "patch",
        "delete",
        "head",
        "options",
    ]

    def get_queryset(self):

        return CandidateEducation.objects.filter(
            candidate__user=self.request.user
        )


# ==========================================
# Candidate Experience - List & Create
# Step 241 - Experience Management
# ==========================================

class CandidateExperienceListCreateView(
    generics.ListCreateAPIView
):

    serializer_class = CandidateExperienceSerializer

    permission_classes = [
        IsAuthenticated,
        IsCandidate,
    ]

    http_method_names = [
        "get",
        "post",
        "head",
        "options",
    ]

    def get_queryset(self):

        return CandidateExperience.objects.filter(
            candidate__user=self.request.user
        )

    def perform_create(self, serializer):

        candidate_profile = get_object_or_404(
            CandidateProfile,
            user=self.request.user,
        )

        serializer.save(
            candidate=candidate_profile
        )


# ==========================================
# Candidate Experience - Detail, Update, Delete
# Step 241 - Experience Management
# ==========================================

class CandidateExperienceDetailView(
    generics.RetrieveUpdateDestroyAPIView
):

    serializer_class = CandidateExperienceSerializer

    permission_classes = [
        IsAuthenticated,
        IsCandidate,
    ]

    http_method_names = [
        "get",
        "patch",
        "delete",
        "head",
        "options",
    ]

    def get_queryset(self):

        return CandidateExperience.objects.filter(
            candidate__user=self.request.user
        )


# ==========================================
# Candidate Saved Jobs - List & Save
# Step 248 - Saved Jobs Management
# ==========================================

class CandidateSavedJobsView(APIView):

    permission_classes = [
        IsAuthenticated,
        IsCandidate,
    ]

    http_method_names = [
        "get",
        "post",
        "head",
        "options",
    ]

    def get(self, request):

        candidate = get_object_or_404(
            CandidateProfile,
            user=request.user,
        )

        saved_jobs = (
            SavedJob.objects.filter(
                candidate=candidate
            )
            .select_related(
                "job",
                "job__company",
            )
            .order_by("-saved_at", "-id")
        )

        serializer = SavedJobSerializer(
            saved_jobs,
            many=True,
        )

        response = Response({
            "message": "Saved jobs retrieved successfully.",
            "count": saved_jobs.count(),
            "saved_jobs": serializer.data,
        })

        response["Cache-Control"] = "private, no-store"

        return response

    def post(self, request):

        candidate = get_object_or_404(
            CandidateProfile,
            user=request.user,
        )

        job_id = request.data.get("job_id")

        if (
            isinstance(job_id, bool)
            or not str(job_id).isdigit()
            or int(job_id) <= 0
        ):
            raise ValidationError({
                "job_id": "A valid job ID is required."
            })

        job = get_object_or_404(
            Job,
            pk=int(job_id),
            status=Job.JobStatus.ACTIVE,
        )

        try:
            with transaction.atomic():
                saved_job, created = SavedJob.objects.get_or_create(
                    candidate=candidate,
                    job=job,
                )

        except IntegrityError:
            saved_job = SavedJob.objects.get(
                candidate=candidate,
                job=job,
            )
            created = False

        serializer = SavedJobSerializer(saved_job)

        response = Response(
            {
                "message": (
                    "Job saved successfully."
                    if created
                    else "Job is already saved."
                ),
                "saved_job": serializer.data,
            },
            status=(
                status.HTTP_201_CREATED
                if created
                else status.HTTP_200_OK
            ),
        )

        response["Cache-Control"] = "private, no-store"

        return response


# ==========================================
# Candidate Saved Jobs - Unsave
# Step 248 - Saved Jobs Management
# ==========================================

class CandidateUnsaveJobView(APIView):

    permission_classes = [
        IsAuthenticated,
        IsCandidate,
    ]

    http_method_names = [
        "delete",
        "options",
    ]

    def delete(self, request, job_id):

        saved_job = get_object_or_404(
            SavedJob,
            candidate__user=request.user,
            job_id=job_id,
        )

        saved_job.delete()

        response = Response(
            {
                "message": (
                    "Job removed from saved jobs successfully."
                )
            },
            status=status.HTTP_200_OK,
        )

        response["Cache-Control"] = "private, no-store"

        return response
