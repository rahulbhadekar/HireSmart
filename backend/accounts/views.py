
from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated

from .serializers import (
    CandidateRegistrationSerializer,
    RecruiterRegistrationSerializer,
    UserProfileSerializer,
)

from .permissions import IsCandidate, IsRecruiter


# Candidate Registration API
class CandidateRegistrationView(generics.CreateAPIView):

    serializer_class = CandidateRegistrationSerializer
    permission_classes = [AllowAny]


# Recruiter Registration API
class RecruiterRegistrationView(generics.CreateAPIView):

    serializer_class = RecruiterRegistrationSerializer
    permission_classes = [AllowAny]


# Candidate Protected Dashboard API
class CandidateDashboardView(APIView):

    permission_classes = [IsCandidate]

    def get(self, request):

        return Response({
            "message": "Welcome to Candidate Dashboard!",
            "email": request.user.email,
            "role": request.user.role,
        })


# Recruiter Protected Dashboard API
class RecruiterDashboardView(APIView):

    permission_classes = [IsRecruiter]

    def get(self, request):

        return Response({
            "message": "Welcome to Recruiter Dashboard!",
            "email": request.user.email,
            "role": request.user.role,
        })


# Current Logged-in User Profile API
class CurrentUserProfileView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        serializer = UserProfileSerializer(request.user)

        return Response(serializer.data)
