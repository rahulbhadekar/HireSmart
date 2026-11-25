
from django.shortcuts import get_object_or_404

from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from accounts.permissions import IsRecruiter

from .models import RecruiterProfile
from .serializers import RecruiterProfileSerializer

from .services.dashboard_service import (
    get_recruiter_dashboard,
)


# ==========================================
# Recruiter Profile API
# ==========================================

class RecruiterProfileView(generics.RetrieveUpdateAPIView):

    serializer_class = RecruiterProfileSerializer

    permission_classes = [
        IsAuthenticated,
        IsRecruiter,
    ]

    http_method_names = [
        "get",
        "patch",
        "head",
        "options",
    ]

    def get_object(self):

        return get_object_or_404(
            RecruiterProfile,
            user=self.request.user
        )


# ==========================================
# Step 253 - Recruiter Dashboard API
# ==========================================

class RecruiterDashboardView(APIView):

    permission_classes = [
        IsAuthenticated,
        IsRecruiter,
    ]

    http_method_names = [
        "get",
        "head",
        "options",
    ]

    def get(self, request):

        # Verify recruiter profile

        recruiter = get_object_or_404(
            RecruiterProfile.objects.select_related(
                "user",
                "company",
            ),
            user=request.user,
        )

        # Retrieve dashboard data

        dashboard_data = get_recruiter_dashboard(
            recruiter
        )

        # Prepare API response

        response = Response({
            "message": "Recruiter dashboard retrieved successfully.",
            **dashboard_data,
        })

        # Prevent caching of private recruiter data

        response["Cache-Control"] = "private, no-store"

        return response
