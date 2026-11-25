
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
# Step 254 - Recruiter Profile API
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


    # ======================================
    # Retrieve Authenticated Recruiter
    # ======================================

    def get_object(self):

        recruiter = get_object_or_404(
            RecruiterProfile.objects.select_related(
                "user",
                "company",
            ),
            user=self.request.user,
        )

        self.check_object_permissions(
            self.request,
            recruiter,
        )

        return recruiter


    # ======================================
    # GET - Retrieve Recruiter Profile
    # ======================================

    def retrieve(self, request, *args, **kwargs):

        recruiter = self.get_object()

        serializer = self.get_serializer(
            recruiter
        )

        response = Response(
            serializer.data
        )

        return response


    # ======================================
    # PATCH - Update Recruiter Profile
    # ======================================

    def partial_update(self, request, *args, **kwargs):

        recruiter = self.get_object()

        serializer = self.get_serializer(
            recruiter,
            data=request.data,
            partial=True,
        )

        serializer.is_valid(
            raise_exception=True
        )

        self.perform_update(serializer)

        recruiter.refresh_from_db()

        updated_serializer = self.get_serializer(
            recruiter
        )

        return Response(
            updated_serializer.data
        )


    # ======================================
    # Prevent Private Profile Data Caching
    # ======================================

    def finalize_response(
        self,
        request,
        response,
        *args,
        **kwargs
    ):

        response = super().finalize_response(
            request,
            response,
            *args,
            **kwargs
        )

        response["Cache-Control"] = "private, no-store"

        return response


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
