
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


class MatchingIntegrationTests(APITestCase):

    @classmethod
    def setUpTestData(cls):

        # ==========================================
        # Recruiter Accounts
        # ==========================================

        cls.recruiter = User.objects.create_user(
            username="integration_recruiter",
            email="integration_recruiter@example.com",
            password="TestPassword123!",
            role="RECRUITER",
        )

        cls.other_recruiter = User.objects.create_user(
            username="integration_other_recruiter",
            email="integration_other@example.com",
            password="TestPassword123!",
            role="RECRUITER",
        )

        # ==========================================
        # Company
        # ==========================================

        cls.company = Company.objects.create(
            name="Integration Test Company",
            industry="Software Development",
            location="Pune",
        )

        RecruiterProfile.objects.update_or_create(
            user=cls.recruiter,
            defaults={
                "company": cls.company,
                "designation": "HR Manager",
            },
        )

        RecruiterProfile.objects.update_or_create(
            user=cls.other_recruiter,
            defaults={
                "company": cls.company,
                "designation": "Technical Recruiter",
            },
        )

        # ==========================================
        # Skills
        # ==========================================

        cls.java, _ = Skill.objects.get_or_create(
            name="Java"
        )

        cls.postgresql, _ = Skill.objects.get_or_create(
            name="PostgreSQL"
        )

        # ==========================================
        # Job Requirements
        # ==========================================

        cls.job = Job.objects.create(
            title="Java Backend Developer",
            description="Java and PostgreSQL development.",
            company=cls.company,
            recruiter=cls.recruiter,
            min_experience=2,
            max_experience=5,
            status=Job.JobStatus.ACTIVE,
        )

        JobSkill.objects.create(
            job=cls.job,
            skill=cls.java,
            is_required=True,
        )

        JobSkill.objects.create(
            job=cls.job,
            skill=cls.postgresql,
            is_required=True,
        )

        # ==========================================
        # Synthetic Candidates
        # ==========================================

        cls.candidate_a = cls.create_candidate(
            identifier="a",
            experience=3,
            skills=[cls.java, cls.postgresql],
        )

        cls.candidate_b = cls.create_candidate(
            identifier="b",
            experience=3,
            skills=[cls.java],
        )

        cls.candidate_c = cls.create_candidate(
            identifier="c",
            experience=1,
            skills=[cls.java],
        )

        cls.candidate_d = cls.create_candidate(
            identifier="d",
            experience=0,
            skills=[cls.java, cls.postgresql],
        )

        cls.candidate_e = cls.create_candidate(
            identifier="e",
            experience=3,
            skills=[cls.java, cls.postgresql],
            visible=False,
        )

        cls.candidate_f = cls.create_candidate(
            identifier="f",
            experience=3,
            skills=[cls.java, cls.postgresql],
        )

        # Candidate who has not applied.

        cls.non_applicant = cls.create_candidate(
            identifier="non_applicant",
            experience=4,
            skills=[cls.java, cls.postgresql],
            apply=False,
        )

    # ==========================================
    # Candidate Factory
    # ==========================================

    @classmethod
    def create_candidate(
        cls,
        identifier,
        experience,
        skills,
        visible=True,
        apply=True,
    ):

        user = User.objects.create_user(
            username=f"integration_candidate_{identifier}",
            email=f"integration_{identifier}@example.com",
            password="TestPassword123!",
            role="CANDIDATE",
        )

        candidate, _ = (
            CandidateProfile.objects.update_or_create(
                user=user,
                defaults={
                    "experience_years": experience,
                },
            )
        )

        CandidateSettings.objects.update_or_create(
            candidate=candidate,
            defaults={
                "profile_visibility": visible,
            },
        )

        for skill in skills:

            CandidateSkill.objects.get_or_create(
                candidate=candidate,
                skill=skill,
            )

        if apply:

            Application.objects.create(
                candidate=candidate,
                job=cls.job,
                status=Application.ApplicationStatus.APPLIED,
            )

        return candidate

    # ==========================================
    # Authentication and URL Helpers
    # ==========================================

    def authenticate(self, user=None):

        if user is None:
            user = self.recruiter

        token = RefreshToken.for_user(user).access_token

        self.client.credentials(
            HTTP_AUTHORIZATION=f"Bearer {token}"
        )

    def jobs_url(self):

        return reverse("matching-job-list")

    def report_url(self):

        return reverse(
            "matching-job-report",
            kwargs={"job_id": self.job.id},
        )

    def candidate_url(self, candidate):

        return reverse(
            "matching-candidate-details",
            kwargs={
                "job_id": self.job.id,
                "candidate_id": candidate.id,
            },
        )

    def get_report(self):

        self.authenticate()

        response = self.client.get(
            self.report_url()
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        return response.data

    def get_candidate_result(self, candidate):

        self.authenticate()

        response = self.client.get(
            self.candidate_url(candidate)
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        return response.data["candidate"]

    def find_candidate(self, report, candidate):

        for group in report["candidate_groups"].values():

            for result in group:

                if result["candidate_id"] == candidate.id:

                    return result

        self.fail(
            f"Candidate {candidate.id} not found in report."
        )

    # ==========================================
    # Test 01 - Applicant Count
    # ==========================================

    def test_job_applicant_count(self):

        self.authenticate()

        response = self.client.get(
            self.jobs_url()
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        job = next(
            item
            for item in response.data["jobs"]
            if item["id"] == self.job.id
        )

        self.assertEqual(
            job["total_applicants"],
            6,
        )

    # ==========================================
    # Test 02 - Evaluation Statistics
    # ==========================================

    def test_complete_report_statistics(self):

        report = self.get_report()

        statistics = report["statistics"]

        self.assertEqual(
            statistics["total_applicants"], 6
        )

        self.assertEqual(
            statistics["complete_evaluations"], 4
        )

        self.assertEqual(
            statistics["partial_evaluations"], 1
        )

        self.assertEqual(
            statistics["restricted_profiles"], 1
        )

        self.assertEqual(
            statistics["ranked_candidates"], 4
        )

        self.assertEqual(
            statistics["unranked_candidates"], 2
        )

        self.assertEqual(
            statistics["insufficient_data"], 0
        )

        self.assertEqual(
            statistics["not_applicable"], 0
        )

    # ==========================================
    # Test 03 - Perfect Matching Score
    # ==========================================

    def test_perfect_candidate_score(self):

        report = self.get_report()

        result = self.find_candidate(
            report,
            self.candidate_a,
        )

        self.assertEqual(
            result["overall_score"],
            100.0,
        )

        self.assertEqual(
            result["evaluation_status"],
            "COMPLETE_EVALUATION",
        )

        self.assertEqual(
            result["evidence_coverage"],
            100.0,
        )

    # ==========================================
    # Test 04 - Partial Skill Score
    # ==========================================

    def test_partial_skill_weighted_score(self):

        report = self.get_report()

        result = self.find_candidate(
            report,
            self.candidate_b,
        )

        self.assertAlmostEqual(
            result["overall_score"],
            61.11,
            places=2,
        )

        self.assertEqual(
            result["matching"]["skill_matching"]["skill_score"],
            50.0,
        )

        self.assertEqual(
            result["matching"]["experience_matching"]["experience_score"],
            100.0,
        )

    # ==========================================
    # Test 05 - Experience Matching
    # ==========================================

    def test_below_minimum_experience_score(self):

        report = self.get_report()

        result = self.find_candidate(
            report,
            self.candidate_c,
        )

        self.assertEqual(
            result["overall_score"],
            50.0,
        )

        experience = result["matching"]["experience_matching"]

        self.assertEqual(
            experience["experience_score"],
            50.0,
        )

        self.assertEqual(
            experience["experience_gap"],
            1.0,
        )

        self.assertEqual(
            experience["evaluation_status"],
            "BELOW_MINIMUM",
        )

    # ==========================================
    # Test 06 - Unknown Experience
    # ==========================================

    def test_unknown_experience_not_ranked(self):

        report = self.get_report()

        result = self.find_candidate(
            report,
            self.candidate_d,
        )

        self.assertEqual(
            result["evaluation_status"],
            "PARTIAL_EVALUATION",
        )

        self.assertIsNone(
            result["overall_score"]
        )

        self.assertIsNone(
            result["rank"]
        )

        self.assertEqual(
            result["available_evidence_score"],
            100.0,
        )

        self.assertAlmostEqual(
            result["evidence_coverage"],
            77.78,
            places=2,
        )

    # ==========================================
    # Test 07 - Private Candidate
    # ==========================================

    def test_restricted_candidate_not_evaluated(self):

        report = self.get_report()

        result = self.find_candidate(
            report,
            self.candidate_e,
        )

        self.assertEqual(
            result["evaluation_status"],
            "ACCESS_RESTRICTED",
        )

        self.assertIsNone(result["overall_score"])
        self.assertIsNone(result["rank"])
        self.assertIsNone(result["matching"])
        self.assertIsNone(result["evidence_coverage"])

        self.assertFalse(
            result["privacy"]["profile_access_allowed"]
        )

        self.assertFalse(
            result["privacy"]["resume_access_allowed"]
        )

    # ==========================================
    # Test 08 - Equal Scores and Tied Ranking
    # ==========================================

    def test_competition_ranking(self):

        report = self.get_report()

        ranked = report["candidate_groups"]["complete"]

        actual_ranks = [
            item["rank"]
            for item in ranked
        ]

        self.assertEqual(
            actual_ranks,
            [1, 1, 3, 4],
        )

        expected_ranks = [
            (self.candidate_a, 1),
            (self.candidate_f, 1),
            (self.candidate_b, 3),
            (self.candidate_c, 4),
        ]

        for candidate, expected_rank in expected_ranks:

            with self.subTest(candidate=candidate.id):

                result = self.find_candidate(
                    report,
                    candidate,
                )

                self.assertEqual(
                    result["rank"],
                    expected_rank,
                )

    # ==========================================
    # Test 09 - Descending Score Order
    # ==========================================

    def test_candidates_sorted_by_score(self):

        report = self.get_report()

        ranked = report["candidate_groups"]["complete"]

        scores = [
            item["overall_score"]
            for item in ranked
        ]

        self.assertEqual(
            scores,
            sorted(scores, reverse=True),
        )

        self.assertEqual(
            scores,
            [100.0, 100.0, 61.11, 50.0],
        )

    # ==========================================
    # Test 10 - Average and Highest Score
    # ==========================================

    def test_score_statistics(self):

        report = self.get_report()

        statistics = report["statistics"]

        self.assertEqual(
            statistics["highest_complete_score"],
            100.0,
        )

        self.assertAlmostEqual(
            statistics["average_complete_score"],
            77.78,
            places=2,
        )

    # ==========================================
    # Test 11 - Skill Gap Analysis
    # ==========================================

    def test_missing_required_skill(self):

        result = self.get_candidate_result(
            self.candidate_b
        )

        analysis = result["matching"]["skill_gap_analysis"]

        required = analysis["required_skills"]

        self.assertIn(
            "Java",
            required["matched_skills"],
        )

        self.assertIn(
            "PostgreSQL",
            required["not_detected_skills"],
        )

        self.assertEqual(
            required["coverage"],
            50.0,
        )

    # ==========================================
    # Test 12 - Explainable Matching
    # ==========================================

    def test_explanation_available(self):

        result = self.get_candidate_result(
            self.candidate_b
        )

        explanation = result["matching"]["explanation"]

        self.assertEqual(
            explanation["explanation_type"],
            "RULE_BASED",
        )

        self.assertTrue(
            explanation["summary"]
        )

        self.assertTrue(
            explanation["strengths"]
        )

        self.assertTrue(
            explanation["review_areas"]
        )

        self.assertTrue(
            explanation["manual_review_required"]
        )

    # ==========================================
    # Test 13 - Report and Details Consistency
    # ==========================================

    def test_report_details_consistency(self):

        report = self.get_report()

        candidates = [
            self.candidate_a,
            self.candidate_b,
            self.candidate_c,
            self.candidate_d,
            self.candidate_e,
            self.candidate_f,
        ]

        fields = [
            "candidate_id",
            "application_id",
            "evaluation_status",
            "overall_score",
            "available_evidence_score",
            "evidence_coverage",
            "privacy",
            "matching",
            "manual_review_required",
        ]

        for candidate in candidates:

            with self.subTest(candidate=candidate.id):

                report_result = self.find_candidate(
                    report,
                    candidate,
                )

                detail_result = self.get_candidate_result(
                    candidate
                )

                for field in fields:

                    self.assertEqual(
                        report_result[field],
                        detail_result[field],
                    )

                # Individual details do not calculate
                # a global candidate rank.

                self.assertIsNone(
                    detail_result["rank"]
                )

    # ==========================================
    # Test 14 - Non-Applicant Protection
    # ==========================================

    def test_non_applicant_not_exposed(self):

        report = self.get_report()

        candidate_ids = [
            result["candidate_id"]
            for group in report["candidate_groups"].values()
            for result in group
        ]

        self.assertNotIn(
            self.non_applicant.id,
            candidate_ids,
        )

        response = self.client.get(
            self.candidate_url(self.non_applicant)
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_404_NOT_FOUND,
        )

    # ==========================================
    # Test 15 - Recruiter Isolation
    # ==========================================

    def test_other_recruiter_cannot_access_results(self):

        self.authenticate(
            self.other_recruiter
        )

        endpoints = [
            self.report_url(),
            self.candidate_url(self.candidate_a),
            self.candidate_url(self.candidate_e),
        ]

        for endpoint in endpoints:

            with self.subTest(endpoint=endpoint):

                response = self.client.get(endpoint)

                self.assertEqual(
                    response.status_code,
                    status.HTTP_404_NOT_FOUND,
                )

    # ==========================================
    # Test 16 - Resume Privacy
    # ==========================================

    def test_resume_access_disabled_for_all_candidates(self):

        report = self.get_report()

        for group in report["candidate_groups"].values():

            for result in group:

                self.assertFalse(
                    result["privacy"]["resume_access_allowed"]
                )

    # ==========================================
    # Test 17 - Personal Information Protection
    # ==========================================

    def test_personal_information_not_leaked(self):

        self.authenticate()

        endpoints = [
            self.report_url(),
            self.candidate_url(self.candidate_a),
            self.candidate_url(self.candidate_e),
        ]

        candidates = [
            self.candidate_a,
            self.candidate_b,
            self.candidate_c,
            self.candidate_d,
            self.candidate_e,
            self.candidate_f,
        ]

        for endpoint in endpoints:

            response = self.client.get(endpoint)

            self.assertEqual(
                response.status_code,
                status.HTTP_200_OK,
            )

            content = response.content.decode()

            for candidate in candidates:

                self.assertNotIn(
                    candidate.user.email,
                    content,
                )

                self.assertNotIn(
                    candidate.user.username,
                    content,
                )

            forbidden_fields = [
                '"password"',
                '"storage_path"',
                '"extracted_text"',
                '"phone"',
                '"email"',
                '"linkedin_url"',
                '"github_url"',
            ]

            for field in forbidden_fields:

                self.assertNotIn(
                    field,
                    content,
                )

    # ==========================================
    # Test 18 - Read-Only Matching
    # ==========================================

    def test_matching_does_not_modify_applications(self):

        before = list(
            Application.objects.filter(
                job=self.job
            ).order_by("id").values()
        )

        self.get_report()

        self.get_candidate_result(
            self.candidate_a
        )

        after = list(
            Application.objects.filter(
                job=self.job
            ).order_by("id").values()
        )

        self.assertEqual(
            before,
            after,
        )

    # ==========================================
    # Test 19 - Manual Review Requirement
    # ==========================================

    def test_all_results_require_manual_review(self):

        report = self.get_report()

        self.assertTrue(
            report["manual_review_required"]
        )

        for group in report["candidate_groups"].values():

            for result in group:

                self.assertTrue(
                    result["manual_review_required"]
                )

    # ==========================================
    # Test 20 - Privacy Changes Reflected
    # ==========================================

    def test_profile_restriction_removes_previous_score(self):

        before = self.get_candidate_result(
            self.candidate_a
        )

        self.assertEqual(
            before["overall_score"],
            100.0,
        )

        CandidateSettings.objects.filter(
            candidate=self.candidate_a
        ).update(
            profile_visibility=False
        )

        report = self.get_report()

        result = self.find_candidate(
            report,
            self.candidate_a,
        )

        self.assertEqual(
            result["evaluation_status"],
            "ACCESS_RESTRICTED",
        )

        self.assertIsNone(result["overall_score"])
        self.assertIsNone(result["rank"])
        self.assertIsNone(result["matching"])

        self.assertEqual(
            report["statistics"]["restricted_profiles"],
            2,
        )

        self.assertEqual(
            report["statistics"]["ranked_candidates"],
            3,
        )
