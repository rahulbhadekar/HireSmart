from django.db.models import Q, Exists, OuterRef

from rest_framework import generics, serializers
from rest_framework.permissions import AllowAny
from rest_framework.pagination import PageNumberPagination

from .models import Job, JobSkill

from .public_serializers import (
    PublicJobListSerializer,
    PublicJobDetailSerializer,
)


# ==========================================
# Public Job Query Validation
# ==========================================

class PublicJobFilterSerializer(serializers.Serializer):

    search = serializers.CharField(
        required=False,
        allow_blank=True,
        max_length=150
    )

    location = serializers.CharField(
        required=False,
        allow_blank=True,
        max_length=150
    )

    job_type = serializers.ChoiceField(
        choices=[
            "FULL_TIME",
            "PART_TIME",
            "INTERNSHIP",
            "CONTRACT",
        ],
        required=False
    )

    work_mode = serializers.ChoiceField(
        choices=[
            "REMOTE",
            "ONSITE",
            "HYBRID",
        ],
        required=False
    )

    min_salary = serializers.IntegerField(
        required=False,
        min_value=0,
        max_value=2147483647
    )

    max_salary = serializers.IntegerField(
        required=False,
        min_value=0,
        max_value=2147483647
    )

    experience = serializers.IntegerField(
        required=False,
        min_value=0,
        max_value=100
    )

    sort = serializers.ChoiceField(
        choices=[
            "latest",
            "oldest",
            "salary_high",
            "salary_low",
            "experience_low",
        ],
        default="latest"
    )

    def validate(self, attrs):

        min_salary = attrs.get("min_salary")
        max_salary = attrs.get("max_salary")

        if (
            min_salary is not None
            and max_salary is not None
            and min_salary > max_salary
        ):
            raise serializers.ValidationError({
                "max_salary": (
                    "Maximum salary must be greater than "
                    "or equal to minimum salary."
                )
            })

        return attrs


# ==========================================
# Public Job Pagination
# ==========================================

class PublicJobPagination(PageNumberPagination):

    page_size = 9

    page_size_query_param = "page_size"

    max_page_size = 30


# ==========================================
# Shared Public Job Queryset
# ==========================================

def get_public_jobs():

    return Job.objects.filter(
        status=Job.JobStatus.ACTIVE
    ).select_related(
        "company"
    ).prefetch_related(
        "job_skills__skill"
    )


# ==========================================
# Search and Filtering Engine
# ==========================================

def filter_public_jobs(queryset, filters):

    search = filters.get("search", "").strip()

    location = filters.get("location", "").strip()

    job_type = filters.get("job_type")

    work_mode = filters.get("work_mode")

    min_salary = filters.get("min_salary")

    max_salary = filters.get("max_salary")

    experience = filters.get("experience")

    sort = filters.get("sort", "latest")

    # Search by title, company, description and skills

    if search:

        for term in search.split():

            matching_skills = JobSkill.objects.filter(
                job_id=OuterRef("pk"),
                skill__name__icontains=term,
            )
            queryset = queryset.filter(
                Q(title__icontains=term)
                | Q(description__icontains=term)
                | Q(company__name__icontains=term)
                | Q(Exists(matching_skills))
            )

    # Location filter

    if location:

        queryset = queryset.filter(
            location__icontains=location
        )

    # Job type filter

    if job_type:

        queryset = queryset.filter(
            job_type=job_type
        )

    # Work mode filter

    if work_mode:

        queryset = queryset.filter(
            work_mode=work_mode
        )

    # Salary range overlap

    if min_salary is not None:

        queryset = queryset.filter(
            Q(max_salary__gte=min_salary)
            | Q(
                max_salary__isnull=True,
                min_salary__gte=min_salary
            )
        )

    if max_salary is not None:

        queryset = queryset.filter(
            Q(min_salary__lte=max_salary)
            | Q(
                min_salary__isnull=True,
                max_salary__lte=max_salary
            )
        )

    # Experience eligibility filter

    if experience is not None:

        queryset = queryset.filter(
            min_experience__lte=experience
        ).filter(
            Q(max_experience__gte=experience)
            | Q(max_experience__isnull=True)
        )

    # Sorting

    ordering = {
        "latest": ("-created_at", "-id"),
        "oldest": ("created_at", "id"),
        "salary_high": ("-max_salary", "-id"),
        "salary_low": ("min_salary", "-id"),
        "experience_low": ("min_experience", "-id"),
    }

    from django.db.models import F

    if sort == "salary_high":

        return queryset.distinct().order_by(
            F("max_salary").desc(nulls_last=True),
            "-id"
        )

    if sort == "salary_low":

        return queryset.distinct().order_by(
            F("min_salary").asc(nulls_last=True),
            "-id"
        )

    return queryset.distinct().order_by(
        *ordering[sort]
    )


# ==========================================
# Public Jobs List API
# GET /api/jobs/public/
# ==========================================

class PublicJobListView(generics.ListAPIView):

    serializer_class = PublicJobListSerializer

    permission_classes = [AllowAny]

    authentication_classes = []

    pagination_class = PublicJobPagination

    http_method_names = [
        "get",
        "head",
        "options"
    ]

    def get_queryset(self):

        filter_serializer = PublicJobFilterSerializer(
            data=self.request.query_params
        )

        filter_serializer.is_valid(
            raise_exception=True
        )

        return filter_public_jobs(
            get_public_jobs(),
            filter_serializer.validated_data
        )


# ==========================================
# Public Job Details API
# GET /api/jobs/public/:id/
# ==========================================

class PublicJobDetailView(generics.RetrieveAPIView):

    serializer_class = PublicJobDetailSerializer

    permission_classes = [AllowAny]

    authentication_classes = []

    http_method_names = [
        "get",
        "head",
        "options"
    ]

    def get_queryset(self):

        return get_public_jobs()