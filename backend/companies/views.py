
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from accounts.permissions import IsRecruiter
from .models import Company
from .serializers import CompanySerializer


class CompanyListCreateView(generics.ListCreateAPIView):

    serializer_class = CompanySerializer

    permission_classes = [
        IsAuthenticated,
        IsRecruiter,
    ]

    def get_queryset(self):
        return Company.objects.all().order_by("id")

    def perform_create(self, serializer):
        company = serializer.save()

        recruiter_profile = self.request.user.recruiter_profile
        recruiter_profile.company = company
        recruiter_profile.save(update_fields=["company"])




class CompanyDetailView(generics.RetrieveUpdateAPIView):

    serializer_class = CompanySerializer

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

    def get_queryset(self):

        recruiter_profile = self.request.user.recruiter_profile

        return Company.objects.filter(
            id=recruiter_profile.company_id
        )
