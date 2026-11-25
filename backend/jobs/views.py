
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated, IsAuthenticatedOrReadOnly
from rest_framework.exceptions import PermissionDenied, ValidationError

from accounts.permissions import IsRecruiter
from .models import Job
from .serializers import JobSerializer


class JobListCreateView(generics.ListCreateAPIView):

    serializer_class = JobSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]

    def get_queryset(self):

        queryset = Job.objects.select_related(
            "company",
            "recruiter"
        ).prefetch_related(
            "job_skills__skill"
        ).order_by("-created_at")

        user = self.request.user

        if (
            user.is_authenticated
            and user.role == "RECRUITER"
        ):
            return queryset.filter(recruiter=user)

        return queryset.filter(status=Job.JobStatus.ACTIVE)

    def perform_create(self, serializer):

        user = self.request.user

        if not user.is_authenticated:
            raise PermissionDenied(
                "Authentication is required to post jobs."
            )

        if user.role != "RECRUITER":
            raise PermissionDenied(
                "Only recruiters can post jobs."
            )

        try:
            recruiter_profile = user.recruiter_profile
        except AttributeError:
            raise ValidationError({
                "recruiter": "Recruiter profile not found."
            })

        if recruiter_profile.company_id is None:
            raise ValidationError({
                "company": "Please register a company before posting jobs."
            })

        serializer.save(
            recruiter=user,
            company_id=recruiter_profile.company_id
        )



from rest_framework.exceptions import NotFound


class JobDetailView(generics.RetrieveUpdateDestroyAPIView):

    serializer_class = JobSerializer

    permission_classes = [IsAuthenticatedOrReadOnly]

    http_method_names = [
        "get",
        "patch",
        "delete",
        "head",
        "options"
    ]

    def get_queryset(self):

        queryset = Job.objects.select_related(
            "company",
            "recruiter"
        ).prefetch_related(
            "job_skills__skill"
        )

        user = self.request.user

        # Candidates and guests can view only active jobs.
        if self.request.method in ["GET", "HEAD"]:
            if (
                user.is_authenticated
                and user.role == "RECRUITER"
            ):
                return queryset.filter(recruiter=user)

            return queryset.filter(
                status=Job.JobStatus.ACTIVE
            )

        # Only recruiters can modify their own jobs.
        if (
            user.is_authenticated
            and user.role == "RECRUITER"
        ):
            return queryset.filter(recruiter=user)

        return queryset.none()

    def perform_update(self, serializer):

        if self.request.user.role != "RECRUITER":
            raise PermissionDenied(
                "Only recruiters can update jobs."
            )

        serializer.save()

    def perform_destroy(self, instance):

        if self.request.user.role != "RECRUITER":
            raise PermissionDenied(
                "Only recruiters can delete jobs."
            )

        instance.delete()



from .models import JobSkill
from .serializers import JobSkillCreateSerializer


class JobSkillCreateView(generics.CreateAPIView):

    serializer_class = JobSkillCreateSerializer
    permission_classes = [
        IsAuthenticated,
        IsRecruiter
    ]

    def get_job(self):

        job_id = self.kwargs.get("job_id")

        try:
            job = Job.objects.get(
                id=job_id,
                recruiter=self.request.user
            )

        except Job.DoesNotExist:
            raise NotFound(
                "Job not found or you do not have permission."
            )

        return job

    def get_serializer_context(self):

        context = super().get_serializer_context()

        context["job"] = self.get_job()

        return context

    def perform_create(self, serializer):

        job = self.get_job()

        serializer.save(job=job)


class JobSkillDetailView(generics.RetrieveUpdateDestroyAPIView):

    serializer_class = JobSkillCreateSerializer

    permission_classes = [
        IsAuthenticated,
        IsRecruiter
    ]

    http_method_names = [
        "get",
        "patch",
        "delete",
        "head",
        "options"
    ]

    def get_queryset(self):

        return JobSkill.objects.filter(
            job__recruiter=self.request.user,
            job_id=self.kwargs["job_id"]
        ).select_related(
            "job",
            "skill"
        )

    def get_serializer_context(self):

        context = super().get_serializer_context()

        context["job"] = Job.objects.filter(
            id=self.kwargs["job_id"],
            recruiter=self.request.user
        ).first()

        return context
