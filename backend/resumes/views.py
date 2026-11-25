import logging
from io import BytesIO

import pymupdf

from django.conf import settings
from django.db import transaction
from django.http import FileResponse
from django.shortcuts import get_object_or_404

from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.exceptions import ValidationError, APIException
from rest_framework.response import Response

from accounts.permissions import IsCandidate
from candidates.models import CandidateProfile

from .models import Resume, ResumeCleanupTask

from .serializers import (
    ResumeSerializer,
    ResumeListSerializer,
    ResumeDetailSerializer,
    ResumeAnalysisSerializer,
)

from .storage import upload_resume, download_resume
from .supabase_client import get_supabase_client
from .cleanup_service import process_resume_cleanup
from .analysis_service import save_resume_analysis
from .section_parser import parse_resume_sections

from jobs.models import Job

from .serializers import JobAnalysisRequestSerializer

from .job_analysis_service import (
    save_job_resume_analysis,
)

from .models import ResumeAnalysis

from .serializers import (
    JobRecommendationRequestSerializer,
)

from .recommendation_service import recommend_jobs


from rest_framework.pagination import (
    PageNumberPagination,
)

from .serializers import (
    ResumeAnalysisHistorySerializer,
    ResumeAnalysisDetailSerializer,
)

from .skill_gap_service import get_skill_gap_analysis


from .dashboard_service import get_resume_dashboard

from .improvement_service import (
    generate_improvement_suggestions,
)

logger = logging.getLogger(__name__)


# ==========================================
# Resume Upload API
# ==========================================

class ResumeUploadView(generics.CreateAPIView):

    serializer_class = ResumeSerializer

    permission_classes = [
        IsAuthenticated,
        IsCandidate,
    ]

    parser_classes = [
        MultiPartParser,
        FormParser,
    ]

    def perform_create(self, serializer):

        try:
            candidate = CandidateProfile.objects.get(
                user=self.request.user
            )

        except CandidateProfile.DoesNotExist:

            raise ValidationError({
                "candidate": "Candidate profile not found."
            })

        uploaded_file = serializer.validated_data.pop("file")
        original_filename = uploaded_file.name

        # Upload resume to Supabase Storage
        try:

            storage_path = upload_resume(
                uploaded_file,
                candidate.id,
            )

        except Exception:

            logger.exception("Resume cloud upload failed.")

            raise APIException(
                "Resume upload failed. Please try again."
            )

        # Save resume metadata in PostgreSQL
        try:

            with transaction.atomic():

                candidate = (
                    CandidateProfile.objects
                    .select_for_update()
                    .get(pk=candidate.pk)
                )

                has_primary_resume = Resume.objects.filter(
                    candidate=candidate,
                    is_primary=True,
                ).exists()

                serializer.save(
                    candidate=candidate,
                    storage_path=storage_path,
                    original_filename=original_filename,
                    is_primary=not has_primary_resume,
                )

        except Exception:

            # Cleanup cloud file if database save fails
            try:

                client = get_supabase_client()

                client.storage.from_(
                    settings.SUPABASE_BUCKET
                ).remove([storage_path])

            except Exception:

                logger.exception(
                    "Resume storage cleanup failed."
                )

            logger.exception(
                "Resume database save failed."
            )

            raise APIException(
                "Unable to save resume details. Please try again."
            )


# ==========================================
# Secure Resume Download API
# ==========================================

class ResumeDownloadView(APIView):

    permission_classes = [
        IsAuthenticated,
        IsCandidate,
    ]

    def get(self, request, pk):

        # Find resume and verify candidate ownership
        resume = get_object_or_404(
            Resume.objects.select_related("candidate"),
            pk=pk,
            candidate__user=request.user,
        )

        # Download private PDF from Supabase
        try:

            file_data = download_resume(
                resume.storage_path
            )

        except Exception:

            logger.exception(
                "Resume cloud download failed."
            )

            raise APIException(
                "Resume download failed. Please try again."
            )

        # Return PDF as a downloadable attachment
        response = FileResponse(
            BytesIO(file_data),
            as_attachment=True,
            filename=resume.original_filename,
            content_type="application/pdf",
        )

        # Security headers
        response["Cache-Control"] = "private, no-store"
        response["X-Content-Type-Options"] = "nosniff"

        return response


# ==========================================
# Candidate Resume Listing API
# ==========================================

class ResumeListView(generics.ListAPIView):

    serializer_class = ResumeListSerializer

    permission_classes = [
        IsAuthenticated,
        IsCandidate,
    ]

    def get_queryset(self):

        return Resume.objects.filter(
            candidate__user=self.request.user
        ).order_by(
            "-is_primary",
            "-uploaded_at",
            "-id",
        )


# ==========================================
# Candidate Resume Detail and Delete API
# ==========================================

class ResumeDetailView(generics.RetrieveDestroyAPIView):

    serializer_class = ResumeDetailSerializer

    permission_classes = [
        IsAuthenticated,
        IsCandidate,
    ]

    def get_queryset(self):

        return Resume.objects.filter(
            candidate__user=self.request.user
        )

    def destroy(self, request, *args, **kwargs):

        with transaction.atomic():

            candidate = get_object_or_404(
                CandidateProfile.objects.select_for_update(),
                user=request.user,
            )

            resume = get_object_or_404(
                Resume.objects.filter(candidate=candidate),
                pk=kwargs["pk"],
            )

            was_primary = resume.is_primary
            storage_path = resume.storage_path

            # Create storage cleanup task
            cleanup_task, _ = (
                ResumeCleanupTask.objects.get_or_create(
                    storage_path=storage_path
                )
            )

            # Delete resume from PostgreSQL
            resume.delete()

            # Assign another primary resume if required
            if was_primary:

                next_resume = Resume.objects.filter(
                    candidate=candidate
                ).order_by(
                    "-uploaded_at",
                    "-id",
                ).first()

                if next_resume:

                    next_resume.is_primary = True

                    next_resume.save(
                        update_fields=["is_primary"]
                    )

            # Delete cloud file after successful commit
            transaction.on_commit(
                lambda task_id=cleanup_task.id:
                process_resume_cleanup(task_id),
                robust=True,
            )

        return Response(
            status=status.HTTP_204_NO_CONTENT
        )


# ==========================================
# Set Primary Resume API
# ==========================================

class SetPrimaryResumeView(APIView):

    permission_classes = [
        IsAuthenticated,
        IsCandidate,
    ]

    def patch(self, request, pk):

        with transaction.atomic():

            candidate = get_object_or_404(
                CandidateProfile.objects.select_for_update(),
                user=request.user,
            )

            resume = get_object_or_404(
                Resume.objects.filter(
                    candidate=candidate
                ),
                pk=pk,
            )

            if not resume.is_primary:

                Resume.objects.filter(
                    candidate=candidate,
                    is_primary=True,
                ).exclude(
                    pk=resume.pk
                ).update(
                    is_primary=False
                )

                resume.is_primary = True

                resume.save(
                    update_fields=["is_primary"]
                )

        return Response({
            "message": "Primary resume updated successfully.",
            "id": resume.id,
            "original_filename": resume.original_filename,
            "is_primary": resume.is_primary,
        })


# ==========================================
# Resume Analysis and Skill Extraction API
# ==========================================

class ResumeAnalyzeView(APIView):

    permission_classes = [
        IsAuthenticated,
        IsCandidate,
    ]

    def post(self, request, pk):

        # Verify resume ownership
        resume = get_object_or_404(
            Resume.objects.select_related("candidate"),
            pk=pk,
            candidate__user=request.user,
        )

        try:

            # Analyze resume and save extracted skills
            analysis = save_resume_analysis(resume)

        except (ValueError, pymupdf.FileDataError):

            raise ValidationError({
                "resume": (
                    "Unable to extract readable text "
                    "from this PDF."
                )
            })

        except Exception:

            logger.exception(
                "Resume analysis failed for resume %s",
                resume.id,
            )

            raise APIException(
                "Resume analysis failed. Please try again."
            )

        # Identify sections from saved text
        sections = parse_resume_sections(
            analysis.extracted_text
        )

        # Serialize analysis result
        serializer = ResumeAnalysisSerializer(analysis)

        # Prepare API response
        response = {
            "message": "Resume analyzed successfully.",

            "analysis": serializer.data,

            "statistics": {

                "character_count": len(
                    analysis.extracted_text
                ),

                "word_count": len(
                    analysis.extracted_text.split()
                ),

                "section_count": len(sections),

                "detected_sections": list(
                    sections.keys()
                ),

                "skill_count": len(
                    analysis.extracted_skills
                ),
            },
        }

        return Response(
            response,
            status=status.HTTP_201_CREATED,
        )




class ResumeJobAnalyzeView(APIView):

    permission_classes = [
        IsAuthenticated,
        IsCandidate,
    ]

    def post(self, request, pk):

        # Validate resume ownership
        resume = get_object_or_404(
            Resume.objects.select_related(
                "candidate"
            ),
            pk=pk,
            candidate__user=request.user
        )

        # Validate request body
        request_serializer = (
            JobAnalysisRequestSerializer(
                data=request.data
            )
        )

        request_serializer.is_valid(
            raise_exception=True
        )

        job_id = request_serializer.validated_data[
            "job_id"
        ]

        # Fetch only active jobs
        job = get_object_or_404(
            Job.objects.filter(
                status__iexact="active"
            ),
            pk=job_id
        )

        # Generate and save analysis
        try:

            analysis, result = (
                save_job_resume_analysis(
                    resume,
                    job
                )
            )

        except (ValueError, pymupdf.FileDataError):

            raise ValidationError({
                "resume":
                    "Unable to extract readable "
                    "text from this PDF."
            })

        except Exception:

            logger.exception(
                "Job analysis failed for "
                "resume %s and job %s",
                resume.id,
                job.id
            )

            raise APIException(
                "Job-specific resume analysis "
                "failed. Please try again."
            )

        serializer = ResumeAnalysisSerializer(
            analysis
        )

        resume_result = result[
            "resume_result"
        ]

        response = {
            "message":
                "Job-specific resume analysis "
                "completed successfully.",

            "analysis": serializer.data,

            "job": {
                "id": job.id,
                "title": job.title,
            },

            "match_category":
                result["match_category"],

            "matching_details":
                result["matching_result"],

            "missing_skills_details":
                result["missing_result"],

            "statistics": {
                "character_count":
                    resume_result["character_count"],

                "word_count":
                    resume_result["word_count"],

                "section_count":
                    resume_result["section_count"],

                "skill_count":
                    resume_result["skill_count"],
            },
        }

        return Response(
            response,
            status=status.HTTP_201_CREATED
        )





class RecommendedJobsView(APIView):

    permission_classes = [
        IsAuthenticated,
        IsCandidate,
    ]

    def get(self, request, pk):

        # Validate resume ownership
        resume = get_object_or_404(
            Resume.objects.select_related(
                "candidate"
            ),
            pk=pk,
            candidate__user=request.user
        )

        # Validate query parameters
        request_serializer = (
            JobRecommendationRequestSerializer(
                data=request.query_params
            )
        )

        request_serializer.is_valid(
            raise_exception=True
        )

        min_score = request_serializer.validated_data[
            "min_score"
        ]

        limit = request_serializer.validated_data[
            "limit"
        ]

        # Fetch latest resume analysis
        analysis = ResumeAnalysis.objects.filter(
            resume=resume
        ).order_by(
            "-analyzed_at",
            "-id"
        ).first()

        # Resume must be analyzed first
        if analysis is None:

            return Response(
                {
                    "message":
                        "Please analyze your resume "
                        "before requesting job "
                        "recommendations.",

                    "resume_id": resume.id
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        # Generate recommendations
        try:

            recommendations = recommend_jobs(
                resume_analysis=analysis,
                min_score=min_score,
                limit=limit
            )

        except Exception:

            logger.exception(
                "Job recommendation failed "
                "for resume %s",
                resume.id
            )

            raise APIException(
                "Unable to generate job "
                "recommendations. Please try again."
            )

        # Generate response message
        if recommendations:

            message = (
                "Job recommendations retrieved "
                "successfully."
            )

        else:

            message = (
                "No matching job recommendations "
                "found."
            )

        return Response(
            {
                "message": message,

                "resume_id": resume.id,

                "analysis_id": analysis.id,

                "extracted_skill_count":
                    len(analysis.extracted_skills),

                "min_score": min_score,

                "limit": limit,

                "recommendation_count":
                    len(recommendations),

                "recommendations":
                    recommendations,
            },
            status=status.HTTP_200_OK
        )
    



class ResumeAnalysisHistoryPagination(
    PageNumberPagination
):

    page_size = 10

    page_size_query_param = "page_size"

    max_page_size = 50


class ResumeAnalysisHistoryView(
    generics.ListAPIView
):

    serializer_class = (
        ResumeAnalysisHistorySerializer
    )

    permission_classes = [
        IsAuthenticated,
        IsCandidate,
    ]

    pagination_class = (
        ResumeAnalysisHistoryPagination
    )

    def get_queryset(self):

        # Validate resume ownership
        resume = get_object_or_404(
            Resume.objects.filter(
                candidate__user=self.request.user
            ),
            pk=self.kwargs["pk"]
        )

        # Fetch previous analysis reports
        return ResumeAnalysis.objects.filter(
            resume=resume
        ).select_related(
            "job"
        ).order_by(
            "-analyzed_at",
            "-id"
        )


class ResumeAnalysisDetailView(
    generics.RetrieveDestroyAPIView
):

    serializer_class = (
        ResumeAnalysisDetailSerializer
    )

    permission_classes = [
        IsAuthenticated,
        IsCandidate,
    ]

    lookup_url_kwarg = "analysis_id"

    def get_queryset(self):

        # Validate resume ownership
        resume = get_object_or_404(
            Resume.objects.filter(
                candidate__user=self.request.user
            ),
            pk=self.kwargs["pk"]
        )

        # Return only reports belonging
        # to the selected resume
        return ResumeAnalysis.objects.filter(
            resume=resume
        ).select_related(
            "job"
        )



class ResumeDashboardView(APIView):

    permission_classes = [
        IsAuthenticated,
        IsCandidate,
    ]

    def get(self, request):

        # Fetch authenticated candidate profile
        candidate = get_object_or_404(
            CandidateProfile,
            user=request.user
        )

        try:

            dashboard = get_resume_dashboard(
                candidate.id
            )

        except Exception:

            logger.exception(
                "Resume dashboard failed for "
                "candidate %s",
                candidate.id
            )

            raise APIException(
                "Unable to retrieve resume "
                "dashboard. Please try again."
            )

        return Response(
            {
                "message":
                    "Resume dashboard retrieved "
                    "successfully.",

                "dashboard": dashboard,
            },
            status=status.HTTP_200_OK
        )




class ResumeSkillGapView(APIView):

    permission_classes = [
        IsAuthenticated,
        IsCandidate,
    ]

    def get(self, request):

        candidate = get_object_or_404(
            CandidateProfile,
            user=request.user
        )

        try:

            skill_gap = get_skill_gap_analysis(
                candidate.id
            )

        except Exception:

            logger.exception(
                "Skill gap analysis failed "
                "for candidate %s",
                candidate.id
            )

            raise APIException(
                "Unable to retrieve skill gap "
                "analysis. Please try again."
            )

        if skill_gap["total_jobs_analyzed"] == 0:

            message = (
                "Analyze your resume against jobs "
                "to receive learning recommendations."
            )

        elif skill_gap["total_missing_skills"] == 0:

            message = (
                "No missing skills detected in "
                "your latest job analyses."
            )

        else:

            message = (
                "Skill gap analysis retrieved "
                "successfully."
            )

        return Response(
            {
                "message": message,
                "skill_gap": skill_gap,
            },
            status=status.HTTP_200_OK
        )



class ResumeImprovementSuggestionsView(APIView):

    permission_classes = [
        IsAuthenticated,
        IsCandidate,
    ]

    def get(self, request, pk):

        # Validate resume ownership

        resume = get_object_or_404(

            Resume.objects.filter(
                candidate__user=request.user
            ),

            pk=pk
        )

        # Fetch latest saved analysis

        analysis = ResumeAnalysis.objects.filter(
            resume=resume
        ).order_by(
            "-analyzed_at",
            "-id"
        ).first()

        if analysis is None:

            return Response(

                {
                    "message": (
                        "Please analyze your resume "
                        "before requesting improvement "
                        "suggestions."
                    ),

                    "resume_id": resume.id,
                },

                status=status.HTTP_400_BAD_REQUEST
            )

        try:

            improvement_report = (
                generate_improvement_suggestions(
                    analysis
                )
            )

        except ValueError:

            raise ValidationError({

                "resume": (
                    "No readable resume content "
                    "available. Please analyze "
                    "your resume again."
                )
            })

        except Exception:

            logger.exception(
                "Resume improvement analysis "
                "failed for resume %s",
                resume.id
            )

            raise APIException(
                "Unable to generate resume "
                "improvement suggestions. "
                "Please try again."
            )

        return Response(

            {
                "message": (
                    "Resume improvement suggestions "
                    "generated successfully."
                ),

                "improvement_report":
                    improvement_report,
            },

            status=status.HTTP_200_OK
        )