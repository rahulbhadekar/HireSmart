
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from .models import Skill
from .serializers import SkillSerializer


class SkillListView(generics.ListAPIView):

    serializer_class = SkillSerializer

    permission_classes = [
        IsAuthenticated,
    ]

    http_method_names = [
        "get",
        "head",
        "options",
    ]

    def get_queryset(self):

        return Skill.objects.all().order_by(
            "name",
            "id",
        )
