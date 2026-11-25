
from django.contrib.auth import get_user_model
from django.urls import reverse

from rest_framework.test import APITestCase
from rest_framework import status

from rest_framework_simplejwt.tokens import RefreshToken

from recruiters.models import RecruiterProfile
from candidates.models import (
    CandidateProfile,
    CandidateSettings,
    CandidateSkill,
)
from companies.models import Company
from jobs.models import Job, JobSkill
from skills.models import Skill
from applications.models import Application


User = get_user_model()


# ==========================================
# Candidate Matching API Security Tests
# ==========================================

class MatchingAPISecurityTests(APITestCase):

    @classmethod
    def setUpTestData(cls):

        # Recruiter A

        cls.recruiter_a = User.objects.create_user(
            username="matching_recruiter_a",
            email="matching_a@example.com",
            password="TestPassword123!",
            role="RECRUITER",
        )

        # Recruiter B

        cls.recruiter_b = User.objects.create_user(
            username="matching_recruiter_b",
            email="matching_b@example.com",
            password="TestPassword123!",
            role="RECRUITER",
        )

        # Candidate account

        cls.candidate_user = User.objects.create_user(
            username="matching_candidate",
            email="matching_candidate@example.com",
            password="TestPassword123!",
            role="CANDIDATE",
        )

        # Company

        cls.company = Company.objects.create(
            name="Matching Test Company",
            industry="Software Development",
            location="Pune",
        )

        # Recruiter profiles

        RecruiterProfile.objects.update_or_create(
            user=cls.recruiter_a,
            defaults={
                "company": cls.company,
                "designation": "HR Manager",
            },
        )

        RecruiterProfile.objects.update_or_create(
            user=cls.recruiter_b,
            defaults={
                "company": cls.company,
                "designation": "Technical Recruiter",
            },
        )

        # Candidate profile

        cls.candidate, _ = (
            CandidateProfile.objects.update_or_create(
                user=cls.candidate_user,
                defaults={
                    "experience_years": 2,
                },
            )
        )

        cls.settings, _ = (
            CandidateSettings.objects.update_or_create(
                candidate=cls.candidate,
                defaults={
                    "profile_visibility": True,
                },
            )
        )

        # Candidate skill

        cls.skill, _ = Skill.objects.get_or_create(
            name="Java"
        )

        CandidateSkill.objects.get_or_create(
            candidate=cls.candidate,
            skill=cls.skill,
        )

        # Recruiter A job

        cls.job_a = Job.objects.create(
            title="Java Developer",
            description="Java backend development.",
            company=cls.company,
            recruiter=cls.recruiter_a,
            min_experience=1,
            max_experience=3,
            status=Job.JobStatus.ACTIVE,
        )

        # Recruiter B job

        cls.job_b = Job.objects.create(
            title="Python Developer",
            description="Python backend development.",
            company=cls.company,
            recruiter=cls.recruiter_b,
            min_experience=1,
            status=Job.JobStatus.ACTIVE,
        )

        # Required job skill

        JobSkill.objects.create(
            job=cls.job_a,
            skill=cls.skill,
            is_required=True,
        )

        # Candidate applied only to Job A

        cls.application = Application.objects.create(
            candidate=cls.candidate,
            job=cls.job_a,
            status=Application.ApplicationStatus.APPLIED,
        )

    # ======================================
    # Helper Methods
    # ======================================

    def authenticate(self, user):

        token = RefreshToken.for_user(user).access_token

        self.client.credentials(
            HTTP_AUTHORIZATION=f"Bearer {token}"
        )

    def jobs_url(self):

        return reverse("matching-job-list")

    def report_url(self, job):

        return reverse(
            "matching-job-report",
            kwargs={
                "job_id": job.id,
            },
        )

    def candidate_url(self, job, candidate):

        return reverse(
            "matching-candidate-details",
            kwargs={
                "job_id": job.id,
                "candidate_id": candidate.id,
            },
        )

    # ======================================
    # Authentication Tests
    # ======================================

    def test_anonymous_access_denied(self):

        response = self.client.get(
            self.jobs_url()
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_401_UNAUTHORIZED,
        )

    def test_invalid_jwt_token(self):

        self.client.credentials(
            HTTP_AUTHORIZATION="Bearer invalid-token"
        )

        response = self.client.get(
            self.jobs_url()
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_401_UNAUTHORIZED,
        )

    def test_valid_recruiter_jwt(self):

        self.authenticate(self.recruiter_a)

        response = self.client.get(
            self.jobs_url()
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

    def test_candidate_role_denied(self):

        self.authenticate(self.candidate_user)

        response = self.client.get(
            self.jobs_url()
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_403_FORBIDDEN,
        )

    def test_inactive_recruiter_denied(self):

        self.authenticate(self.recruiter_a)

        self.recruiter_a.is_active = False

        self.recruiter_a.save(
            update_fields=["is_active"]
        )

        response = self.client.get(
            self.jobs_url()
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_401_UNAUTHORIZED,
        )

    # ======================================
    # Job Ownership Tests
    # ======================================

    def test_only_owned_jobs_returned(self):

        self.authenticate(self.recruiter_a)

        response = self.client.get(
            self.jobs_url()
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        job_ids = [
            job["id"]
            for job in response.data["jobs"]
        ]

        self.assertIn(
            self.job_a.id,
            job_ids,
        )

        self.assertNotIn(
            self.job_b.id,
            job_ids,
        )

    def test_other_recruiter_job_denied(self):

        self.authenticate(self.recruiter_b)

        response = self.client.get(
            self.report_url(self.job_a)
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_404_NOT_FOUND,
        )

    def test_other_recruiter_candidate_denied(self):

        self.authenticate(self.recruiter_b)

        response = self.client.get(
            self.candidate_url(
                self.job_a,
                self.candidate,
            )
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_404_NOT_FOUND,
        )

    def test_candidate_not_applied_to_job(self):

        self.authenticate(self.recruiter_b)

        response = self.client.get(
            self.candidate_url(
                self.job_b,
                self.candidate,
            )
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_404_NOT_FOUND,
        )

    # ======================================
    # Authorized Matching Tests
    # ======================================

    def test_authorized_job_report(self):

        self.authenticate(self.recruiter_a)

        response = self.client.get(
            self.report_url(self.job_a)
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        statistics = response.data["statistics"]

        self.assertEqual(
            statistics["total_applicants"],
            1,
        )

        self.assertEqual(
            statistics["complete_evaluations"],
            1,
        )

        self.assertEqual(
            statistics["ranked_candidates"],
            1,
        )

    def test_authorized_candidate_details(self):

        self.authenticate(self.recruiter_a)

        response = self.client.get(
            self.candidate_url(
                self.job_a,
                self.candidate,
            )
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        result = response.data["candidate"]

        self.assertEqual(
            result["overall_score"],
            100.0,
        )

        self.assertTrue(
            result["manual_review_required"]
        )

        self.assertFalse(
            result["privacy"]["resume_access_allowed"]
        )

    def test_empty_job_report(self):

        self.authenticate(self.recruiter_b)

        response = self.client.get(
            self.report_url(self.job_b)
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        self.assertEqual(
            response.data["statistics"]["total_applicants"],
            0,
        )

    # ======================================
    # Candidate Privacy Tests
    # ======================================

    def assert_restricted_candidate(self):

        self.authenticate(self.recruiter_a)

        response = self.client.get(
            self.candidate_url(
                self.job_a,
                self.candidate,
            )
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        result = response.data["candidate"]

        self.assertEqual(
            result["evaluation_status"],
            "ACCESS_RESTRICTED",
        )

        self.assertEqual(
            result["privacy"]["profile_access_status"],
            "ACCESS_RESTRICTED",
        )

        self.assertFalse(
            result["privacy"]["profile_access_allowed"]
        )

        self.assertFalse(
            result["privacy"]["resume_access_allowed"]
        )

        self.assertIsNone(result["matching"])

        self.assertIsNone(result["overall_score"])

        self.assertIsNone(result["rank"])

    def test_private_candidate_profile(self):

        self.settings.profile_visibility = False

        self.settings.save(
            update_fields=["profile_visibility"]
        )

        self.assert_restricted_candidate()

    def test_missing_candidate_settings(self):

        CandidateSettings.objects.filter(
            candidate=self.candidate
        ).delete()

        self.assert_restricted_candidate()

    def test_inactive_candidate_profile(self):

        self.candidate_user.is_active = False

        self.candidate_user.save(
            update_fields=["is_active"]
        )

        self.assert_restricted_candidate()

    def test_private_candidate_not_ranked(self):

        self.settings.profile_visibility = False

        self.settings.save(
            update_fields=["profile_visibility"]
        )

        self.authenticate(self.recruiter_a)

        response = self.client.get(
            self.report_url(self.job_a)
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        statistics = response.data["statistics"]

        self.assertEqual(
            statistics["ranked_candidates"],
            0,
        )

        self.assertEqual(
            statistics["restricted_profiles"],
            1,
        )

    # ======================================
    # HTTP Method Security
    # ======================================

    def test_post_not_allowed(self):

        self.authenticate(self.recruiter_a)

        response = self.client.post(
            self.jobs_url(),
            {},
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_405_METHOD_NOT_ALLOWED,
        )

    def test_patch_not_allowed(self):

        self.authenticate(self.recruiter_a)

        response = self.client.patch(
            self.report_url(self.job_a),
            {},
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_405_METHOD_NOT_ALLOWED,
        )

    def test_delete_not_allowed(self):

        self.authenticate(self.recruiter_a)

        response = self.client.delete(
            self.candidate_url(
                self.job_a,
                self.candidate,
            )
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_405_METHOD_NOT_ALLOWED,
        )

    # ======================================
    # Response Security Tests
    # ======================================

    def test_private_cache_control(self):

        self.authenticate(self.recruiter_a)

        endpoints = [
            self.jobs_url(),
            self.report_url(self.job_a),
            self.candidate_url(
                self.job_a,
                self.candidate,
            ),
        ]

        for endpoint in endpoints:

            with self.subTest(endpoint=endpoint):

                response = self.client.get(
                    endpoint
                )

                self.assertEqual(
                    response.status_code,
                    status.HTTP_200_OK,
                )

                self.assertEqual(
                    response["Cache-Control"],
                    "private, no-store",
                )

    def test_personal_information_not_exposed(self):

        self.authenticate(self.recruiter_a)

        response = self.client.get(
            self.report_url(self.job_a)
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        content = response.content.decode()

        self.assertNotIn(
            self.candidate_user.email,
            content,
        )

        self.assertNotIn(
            self.candidate_user.username,
            content,
        )

        self.assertNotIn(
            '"storage_path"',
            content,
        )

        self.assertNotIn(
            '"extracted_text"',
            content,
        )

        self.assertNotIn(
            '"password"',
            content,
        )

    def test_matching_does_not_update_application(self):

        self.authenticate(self.recruiter_a)

        response = self.client.get(
            self.report_url(self.job_a)
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        self.application.refresh_from_db()

        self.assertEqual(
            self.application.status,
            Application.ApplicationStatus.APPLIED,
        )

    def test_invalid_experience_range(self):

        self.job_a.min_experience = 5

        self.job_a.max_experience = 2

        self.job_a.save(
            update_fields=[
                "min_experience",
                "max_experience",
            ]
        )

        self.authenticate(self.recruiter_a)

        response = self.client.get(
            self.report_url(self.job_a)
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST,
        )
