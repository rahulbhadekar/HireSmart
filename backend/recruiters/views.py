
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from accounts.permissions import IsRecruiter
from .models import RecruiterProfile
from .serializers import RecruiterProfileSerializer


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
        return RecruiterProfile.objects.get(
            user=self.request.user
        )
