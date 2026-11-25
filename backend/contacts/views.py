from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.throttling import SimpleRateThrottle
from rest_framework.views import APIView

from .serializers import ContactMessageSerializer


class ContactMessageThrottle(SimpleRateThrottle):

    scope = "contact_messages"

    rate = "5/hour"

    def get_cache_key(self, request, view):

        ident = self.get_ident(request)

        return self.cache_format % {
            "scope": self.scope,
            "ident": ident,
        }


class ContactMessageView(APIView):

    permission_classes = [AllowAny]

    authentication_classes = []

    throttle_classes = [ContactMessageThrottle]

    http_method_names = [
        "post",
        "options",
    ]

    def post(self, request):

        serializer = ContactMessageSerializer(
            data=request.data
        )

        serializer.is_valid(
            raise_exception=True
        )

        serializer.save()

        return Response(
            {
                "success": True,
                "message": (
                    "Your message has been submitted successfully."
                ),
            },
            status=status.HTTP_201_CREATED,
        )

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