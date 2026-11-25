
from django.db import transaction
from django.db.models import Count

from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import ValidationError

from accounts.permissions import IsCandidate, IsRecruiter
from candidates.models import CandidateProfile

from notifications.services import (
    notify_application_submitted,
    notify_application_status_changed,
)

from .models import Application

from .serializers import (
    ApplicationSerializer,
    ApplicationCreateSerializer,
    ApplicationStatusUpdateSerializer,
    CandidateApplicationSerializer,
)


# ==========================================
# Create Job Application
# Step 250.12 - Automatic Notification
# ==========================================

class ApplicationCreateView(generics.CreateAPIView):

    serializer_class = ApplicationCreateSerializer

    permission_classes = [
        IsAuthenticated,
        IsCandidate
    ]

    @transaction.atomic
    def perform_create(self, serializer):

        try:
            candidate = CandidateProfile.objects.get(
                user=self.request.user
            )

        except CandidateProfile.DoesNotExist:
            raise ValidationError({
                "candidate": "Candidate profile not found."
            })

        # Create application

        application = serializer.save(
            candidate=candidate
        )

        # Generate automatic notification

        notify_application_submitted(
            application
        )


# ==========================================
# Candidate Application List
# ==========================================

class CandidateApplicationListView(generics.ListAPIView):

    serializer_class = ApplicationSerializer

    permission_classes = [
        IsAuthenticated,
        IsCandidate
    ]

    def get_queryset(self):

        return Application.objects.filter(
            candidate__user=self.request.user
        ).select_related(
            "candidate",
            "candidate__user",
            "job",
            "job__company"
        ).order_by("-applied_at")


# ==========================================
# Recruiter Application List
# ==========================================

class RecruiterApplicationListView(generics.ListAPIView):

    serializer_class = ApplicationSerializer

    permission_classes = [
        IsAuthenticated,
        IsRecruiter
    ]

    def get_queryset(self):

        return Application.objects.filter(
            job__recruiter=self.request.user
        ).select_related(
            "candidate",
            "candidate__user",
            "job",
            "job__company"
        ).order_by("-applied_at")


# ==========================================
# Recruiter Application Status Update
# Step 250.12 - Automatic Notification
# ==========================================

class RecruiterApplicationStatusUpdateView(
    generics.UpdateAPIView
):

    serializer_class = ApplicationStatusUpdateSerializer

    permission_classes = [
        IsAuthenticated,
        IsRecruiter
    ]

    http_method_names = ["patch", "options"]

    def get_queryset(self):

        return Application.objects.filter(
            job__recruiter=self.request.user
        ).select_related(
            "candidate",
            "candidate__user",
            "job",
            "job__company"
        )

    # ======================================
    # Atomic Status Update
    # ======================================

    @transaction.atomic
    def update(self, request, *args, **kwargs):

        return super().update(
            request,
            *args,
            **kwargs
        )

    # ======================================
    # Lock Application During Status Update
    # ======================================

    def get_object(self):

        application = super().get_object()

        application = Application.objects.select_for_update().get(
            pk=application.pk
        )

        return application

    # ======================================
    # Save Status and Generate Notification
    # ======================================

    def perform_update(self, serializer):

        previous_status = serializer.instance.status

        application = serializer.save()

        notify_application_status_changed(
            application=application,
            previous_status=previous_status
        )


# ==========================================
# Candidate Application Detail
# ==========================================

class CandidateApplicationDetailView(
    generics.RetrieveAPIView
):

    serializer_class = ApplicationSerializer

    permission_classes = [
        IsAuthenticated,
        IsCandidate
    ]

    def get_queryset(self):

        return Application.objects.filter(
            candidate__user=self.request.user
        ).select_related(
            "candidate",
            "candidate__user",
            "job",
            "job__company"
        )


# ==========================================
# Candidate Application Withdraw
# ==========================================

class CandidateApplicationWithdrawView(
    generics.DestroyAPIView
):

    permission_classes = [
        IsAuthenticated,
        IsCandidate
    ]

    queryset = Application.objects.all()

    def get_queryset(self):

        return Application.objects.filter(
            candidate__user=self.request.user,
            status=Application.ApplicationStatus.APPLIED
        )


# ==========================================
# Recruiter Application Detail
# ==========================================

class RecruiterApplicationDetailView(
    generics.RetrieveAPIView
):

    serializer_class = ApplicationSerializer

    permission_classes = [
        IsAuthenticated,
        IsRecruiter
    ]

    def get_queryset(self):

        return Application.objects.filter(
            job__recruiter=self.request.user
        ).select_related(
            "candidate",
            "candidate__user",
            "job",
            "job__company"
        )


# ==========================================
# Candidate My Applications Dashboard
# Step 249 - My Applications
# ==========================================

class CandidateMyApplicationsView(APIView):

    permission_classes = [
        IsAuthenticated,
        IsCandidate
    ]

    http_method_names = [
        "get",
        "head",
        "options"
    ]

    def get(self, request):

        # ==================================
        # Verify Candidate Profile
        # ==================================

        try:
            candidate = CandidateProfile.objects.get(
                user=request.user
            )

        except CandidateProfile.DoesNotExist:
            raise ValidationError({
                "candidate": "Candidate profile not found."
            })

        # ==================================
        # Candidate Applications
        # ==================================

        applications = Application.objects.filter(
            candidate=candidate
        )

        # ==================================
        # Application Status Summary
        # ==================================

        status_counts = {
            item["status"]: item["total"]
            for item in applications.values(
                "status"
            ).annotate(
                total=Count("id")
            ).order_by()
        }

        summary = {
            "total": sum(status_counts.values()),

            "applied": status_counts.get(
                Application.ApplicationStatus.APPLIED,
                0
            ),

            "reviewing": status_counts.get(
                Application.ApplicationStatus.REVIEWING,
                0
            ),

            "shortlisted": status_counts.get(
                Application.ApplicationStatus.SHORTLISTED,
                0
            ),

            "rejected": status_counts.get(
                Application.ApplicationStatus.REJECTED,
                0
            ),

            "hired": status_counts.get(
                Application.ApplicationStatus.HIRED,
                0
            ),
        }

        # ==================================
        # Status Filtering
        # ==================================

        status_filter = request.query_params.get(
            "status",
            ""
        ).strip().upper()

        allowed_statuses = {
            choice[0]
            for choice in Application.ApplicationStatus.choices
        }

        if status_filter and status_filter != "ALL":

            if status_filter not in allowed_statuses:

                raise ValidationError({
                    "status": (
                        "Invalid application status. "
                        "Choose APPLIED, REVIEWING, "
                        "SHORTLISTED, REJECTED, or HIRED."
                    )
                })

            applications = applications.filter(
                status=status_filter
            )

        # ==================================
        # Optimize Database Queries
        # ==================================

        applications = applications.select_related(
            "job",
            "job__company"
        ).order_by(
            "-applied_at",
            "-id"
        )

        # ==================================
        # Serialize Application Data
        # ==================================

        serializer = CandidateApplicationSerializer(
            applications,
            many=True
        )

        application_data = serializer.data

        # ==================================
        # API Response
        # ==================================

        response = Response({
            "message": "Applications retrieved successfully.",
            "count": len(application_data),
            "summary": summary,
            "applications": application_data,
        })

        response["Cache-Control"] = "private, no-store"

        return response
