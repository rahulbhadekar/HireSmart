
from django.contrib.auth import get_user_model
from django.test import TestCase

from rest_framework.test import APIClient

from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.token_blacklist.models import (
    BlacklistedToken,
)

from candidates.models import (
    CandidateProfile,
    CandidateSettings,
)

from notifications.models import Notification

from notifications.services import (
    is_notification_enabled,
    notify_resume_analysis_completed,
    notify_job_recommendations,
    create_notification,
)


User = get_user_model()


class CandidateSettingsTests(TestCase):

    BASE = "/api/candidates/settings/"

    OLD_PASSWORD = "HireSmart@Old2026!"
    NEW_PASSWORD = "Secure@NewPassword2026!"

    @classmethod
    def setUpTestData(cls):

        cls.user = User.objects.create_user(
            username="settings_candidate",
            email="settings_candidate@example.com",
            password=cls.OLD_PASSWORD,
            first_name="Test",
            last_name="Candidate",
            role="CANDIDATE",
        )

        cls.candidate = CandidateProfile.objects.create(
            user=cls.user
        )

        cls.other_user = User.objects.create_user(
            username="other_candidate",
            email="other_candidate@example.com",
            password=cls.OLD_PASSWORD,
            role="CANDIDATE",
        )

        cls.other_candidate = CandidateProfile.objects.create(
            user=cls.other_user
        )

        cls.recruiter = User.objects.create_user(
            username="settings_recruiter",
            email="settings_recruiter@example.com",
            password=cls.OLD_PASSWORD,
            role="RECRUITER",
        )

    def setUp(self):

        self.client = APIClient()

        self.refresh = RefreshToken.for_user(
            self.user
        )

        self.access = str(
            self.refresh.access_token
        )

        self.client.credentials(
            HTTP_AUTHORIZATION=f"Bearer {self.access}"
        )

    def change_password(self, **overrides):

        payload = {
            "current_password": self.OLD_PASSWORD,
            "new_password": self.NEW_PASSWORD,
            "confirm_password": self.NEW_PASSWORD,
        }

        payload.update(overrides)

        return self.client.post(
            self.BASE + "change-password/",
            payload,
            format="json",
        )

    def deactivate(self, **overrides):

        payload = {
            "password": self.OLD_PASSWORD,
            "confirm_deactivation": True,
        }

        payload.update(overrides)

        return self.client.post(
            self.BASE + "deactivate/",
            payload,
            format="json",
        )

    # ==========================================
    # Settings Overview Tests
    # ==========================================

    def test_01_settings_overview(self):

        response = self.client.get(self.BASE)

        self.assertEqual(response.status_code, 200)

        self.assertEqual(
            response.data["account"]["email"],
            self.user.email,
        )

    def test_02_default_settings(self):

        response = self.client.get(self.BASE)

        preferences = response.data["settings"]

        self.assertTrue(
            preferences["application_notifications"]
        )

        self.assertTrue(
            preferences["resume_analysis_notifications"]
        )

        self.assertTrue(
            preferences["job_recommendation_notifications"]
        )

        self.assertEqual(
            preferences["theme"], "SYSTEM"
        )

    def test_03_settings_created_only_once(self):

        self.client.get(self.BASE)
        self.client.get(self.BASE)

        self.assertEqual(
            CandidateSettings.objects.filter(
                candidate=self.candidate
            ).count(),
            1,
        )

    def test_04_private_cache_header(self):

        response = self.client.get(self.BASE)

        self.assertEqual(
            response["Cache-Control"],
            "private, no-store",
        )

    def test_05_anonymous_access_blocked(self):

        client = APIClient()

        response = client.get(self.BASE)

        self.assertEqual(response.status_code, 401)

    def test_06_recruiter_access_blocked(self):

        token = RefreshToken.for_user(
            self.recruiter
        ).access_token

        self.client.credentials(
            HTTP_AUTHORIZATION=f"Bearer {token}"
        )

        response = self.client.get(self.BASE)

        self.assertEqual(response.status_code, 403)

    # ==========================================
    # Account Settings Tests
    # ==========================================

    def test_07_update_account(self):

        response = self.client.patch(
            self.BASE + "account/",
            {
                "first_name": "Updated",
                "last_name": "Candidate",
                "username": "updated_candidate",
            },
            format="json",
        )

        self.assertEqual(response.status_code, 200)

        self.user.refresh_from_db()

        self.assertEqual(
            self.user.first_name, "Updated"
        )

        self.assertEqual(
            self.user.username, "updated_candidate"
        )

    def test_08_duplicate_username(self):

        response = self.client.patch(
            self.BASE + "account/",
            {"username": self.other_user.username},
            format="json",
        )

        self.assertEqual(response.status_code, 400)

    def test_09_case_insensitive_duplicate(self):

        response = self.client.patch(
            self.BASE + "account/",
            {"username": self.other_user.username.upper()},
            format="json",
        )

        self.assertEqual(response.status_code, 400)

    def test_10_blank_first_name(self):

        response = self.client.patch(
            self.BASE + "account/",
            {"first_name": "   "},
            format="json",
        )

        self.assertEqual(response.status_code, 400)

    def test_11_blank_last_name(self):

        response = self.client.patch(
            self.BASE + "account/",
            {"last_name": ""},
            format="json",
        )

        self.assertEqual(response.status_code, 400)

    def test_12_protected_account_fields(self):

        original_email = self.user.email

        self.client.patch(
            self.BASE + "account/",
            {
                "email": "changed@example.com",
                "role": "RECRUITER",
                "is_active": False,
            },
            format="json",
        )

        self.user.refresh_from_db()

        self.assertEqual(
            self.user.email, original_email
        )

        self.assertEqual(
            self.user.role, "CANDIDATE"
        )

        self.assertTrue(self.user.is_active)

    def test_13_account_isolation(self):

        original_username = self.other_user.username

        response = self.client.patch(
            self.BASE + "account/",
            {
                "id": self.other_user.id,
                "username": "isolated_candidate",
            },
            format="json",
        )

        self.assertEqual(response.status_code, 200)

        self.other_user.refresh_from_db()

        self.assertEqual(
            self.other_user.username,
            original_username,
        )

    # ==========================================
    # Password Security Tests
    # ==========================================

    def test_14_wrong_current_password(self):

        response = self.change_password(
            current_password="WrongPassword"
        )

        self.assertEqual(response.status_code, 400)

    def test_15_password_confirmation_mismatch(self):

        response = self.change_password(
            confirm_password="DifferentPassword"
        )

        self.assertEqual(response.status_code, 400)

    def test_16_weak_password_rejected(self):

        response = self.change_password(
            new_password="123",
            confirm_password="123",
        )

        self.assertEqual(response.status_code, 400)

    def test_17_same_password_rejected(self):

        response = self.change_password(
            new_password=self.OLD_PASSWORD,
            confirm_password=self.OLD_PASSWORD,
        )

        self.assertEqual(response.status_code, 400)

    def test_18_successful_password_change(self):

        response = self.change_password()

        self.assertEqual(response.status_code, 200)

        self.user.refresh_from_db()

        self.assertTrue(
            self.user.check_password(self.NEW_PASSWORD)
        )

        self.assertFalse(
            self.user.check_password(self.OLD_PASSWORD)
        )

        self.assertTrue(
            response.data["requires_login"]
        )

    def test_19_old_access_token_rejected(self):

        response = self.change_password()

        self.assertEqual(response.status_code, 200)

        response = self.client.get(self.BASE)

        self.assertEqual(response.status_code, 401)

    def test_20_old_refresh_token_blacklisted(self):

        response = self.change_password()

        self.assertEqual(response.status_code, 200)

        self.assertTrue(
            BlacklistedToken.objects.filter(
                token__jti=self.refresh["jti"]
            ).exists()
        )

        response = APIClient().post(
            "/api/auth/token/refresh/",
            {"refresh": str(self.refresh)},
            format="json",
        )

        self.assertEqual(response.status_code, 401)

    def test_21_login_with_new_password(self):

        response = self.change_password()

        self.assertEqual(response.status_code, 200)

        response = APIClient().post(
            "/api/auth/login/",
            {
                "email": self.user.email,
                "password": self.NEW_PASSWORD,
            },
            format="json",
        )

        self.assertEqual(response.status_code, 200)

        self.assertIn("access", response.data)
        self.assertIn("refresh", response.data)

    def test_22_old_password_login_rejected(self):

        response = self.change_password()

        self.assertEqual(response.status_code, 200)

        response = APIClient().post(
            "/api/auth/login/",
            {
                "email": self.user.email,
                "password": self.OLD_PASSWORD,
            },
            format="json",
        )

        self.assertEqual(response.status_code, 401)

    def test_23_multiple_sessions_revoked(self):

        second_refresh = RefreshToken.for_user(
            self.user
        )

        response = self.change_password()

        self.assertEqual(response.status_code, 200)

        self.assertTrue(
            BlacklistedToken.objects.filter(
                token__jti=second_refresh["jti"]
            ).exists()
        )

    # ==========================================
    # Notification Preference Tests
    # ==========================================

    def test_24_update_notification_preferences(self):

        response = self.client.patch(
            self.BASE + "notifications/",
            {
                "application_notifications": False,
                "resume_analysis_notifications": False,
                "job_recommendation_notifications": False,
            },
            format="json",
        )

        self.assertEqual(response.status_code, 200)

        settings = CandidateSettings.objects.get(
            candidate=self.candidate
        )

        self.assertFalse(
            settings.application_notifications
        )

        self.assertFalse(
            settings.resume_analysis_notifications
        )

        self.assertFalse(
            settings.job_recommendation_notifications
        )

    def test_25_default_notifications_enabled(self):

        self.assertTrue(
            is_notification_enabled(
                self.user, "application"
            )
        )

    def test_26_application_notification_disabled(self):

        CandidateSettings.objects.create(
            candidate=self.candidate,
            application_notifications=False,
        )

        result = create_notification(
            user=self.user,
            title="Application Test",
            message="Test notification",
            category="application",
        )

        self.assertIsNone(result)

    def test_27_resume_notification_disabled(self):

        CandidateSettings.objects.create(
            candidate=self.candidate,
            resume_analysis_notifications=False,
        )

        result = notify_resume_analysis_completed(
            self.user
        )

        self.assertIsNone(result)

    def test_28_job_notification_disabled(self):

        CandidateSettings.objects.create(
            candidate=self.candidate,
            job_recommendation_notifications=False,
        )

        result = notify_job_recommendations(
            self.user
        )

        self.assertIsNone(result)

    def test_29_enabled_notification_created(self):

        result = notify_resume_analysis_completed(
            self.user
        )

        self.assertIsNotNone(result)

        self.assertTrue(
            Notification.objects.filter(
                user=self.user,
                title="Resume Analysis Completed",
            ).exists()
        )

    def test_30_general_notifications_unaffected(self):

        CandidateSettings.objects.create(
            candidate=self.candidate,
            application_notifications=False,
            resume_analysis_notifications=False,
            job_recommendation_notifications=False,
        )

        result = create_notification(
            user=self.user,
            title="General Notification",
            message="Important account information.",
        )

        self.assertIsNotNone(result)

    def test_31_existing_notifications_preserved(self):

        notification = notify_resume_analysis_completed(
            self.user
        )

        response = self.client.patch(
            self.BASE + "notifications/",
            {"resume_analysis_notifications": False},
            format="json",
        )

        self.assertEqual(response.status_code, 200)

        self.assertTrue(
            Notification.objects.filter(
                pk=notification.pk
            ).exists()
        )

    def test_32_invalid_notification_preference(self):

        response = self.client.patch(
            self.BASE + "notifications/",
            {"application_notifications": "invalid"},
            format="json",
        )

        self.assertEqual(response.status_code, 400)

    def test_33_notification_preferences_isolated(self):

        response = self.client.patch(
            self.BASE + "notifications/",
            {"application_notifications": False},
            format="json",
        )

        self.assertEqual(response.status_code, 200)

        self.assertTrue(
            is_notification_enabled(
                self.other_user, "application"
            )
        )

    # ==========================================
    # Appearance Settings Tests
    # ==========================================

    def test_34_dark_theme(self):

        response = self.client.patch(
            self.BASE + "appearance/",
            {"theme": "DARK"},
            format="json",
        )

        self.assertEqual(response.status_code, 200)

        self.assertEqual(
            response.data["settings"]["theme"],
            "DARK",
        )

    def test_35_light_theme(self):

        response = self.client.patch(
            self.BASE + "appearance/",
            {"theme": "LIGHT"},
            format="json",
        )

        self.assertEqual(response.status_code, 200)

        self.assertEqual(
            response.data["settings"]["theme"],
            "LIGHT",
        )

    def test_36_invalid_theme(self):

        response = self.client.patch(
            self.BASE + "appearance/",
            {"theme": "INVALID"},
            format="json",
        )

        self.assertEqual(response.status_code, 400)

    def test_37_theme_persistence(self):

        self.client.patch(
            self.BASE + "appearance/",
            {"theme": "DARK"},
            format="json",
        )

        response = self.client.get(self.BASE)

        self.assertEqual(
            response.data["settings"]["theme"],
            "DARK",
        )

    # ==========================================
    # Privacy Settings Tests
    # ==========================================

    def test_38_privacy_endpoint_reserved(self):

        response = self.client.patch(
            self.BASE + "privacy/",
            {"profile_visibility": False},
            format="json",
        )

        self.assertEqual(response.status_code, 501)

        self.assertFalse(
            response.data["available"]
        )

    # ==========================================
    # Account Deactivation Tests
    # ==========================================

    def test_39_wrong_deactivation_password(self):

        response = self.deactivate(
            password="WrongPassword"
        )

        self.assertEqual(response.status_code, 400)

        self.user.refresh_from_db()

        self.assertTrue(self.user.is_active)

    def test_40_deactivation_confirmation_required(self):

        response = self.deactivate(
            confirm_deactivation=False
        )

        self.assertEqual(response.status_code, 400)

    def test_41_successful_deactivation(self):

        response = self.deactivate()

        self.assertEqual(response.status_code, 200)

        self.user.refresh_from_db()

        self.assertFalse(self.user.is_active)

        self.assertTrue(
            response.data["requires_login"]
        )

    def test_42_deactivated_access_rejected(self):

        response = self.deactivate()

        self.assertEqual(response.status_code, 200)

        response = self.client.get(self.BASE)

        self.assertEqual(response.status_code, 401)

    def test_43_deactivated_refresh_rejected(self):

        response = self.deactivate()

        self.assertEqual(response.status_code, 200)

        response = APIClient().post(
            "/api/auth/token/refresh/",
            {"refresh": str(self.refresh)},
            format="json",
        )

        self.assertEqual(response.status_code, 401)

    def test_44_deactivated_login_rejected(self):

        response = self.deactivate()

        self.assertEqual(response.status_code, 200)

        response = APIClient().post(
            "/api/auth/login/",
            {
                "email": self.user.email,
                "password": self.OLD_PASSWORD,
            },
            format="json",
        )

        self.assertEqual(response.status_code, 401)

    def test_45_candidate_data_preserved(self):

        response = self.deactivate()

        self.assertEqual(response.status_code, 200)

        self.assertTrue(
            CandidateProfile.objects.filter(
                pk=self.candidate.pk
            ).exists()
        )

    def test_46_other_account_unaffected(self):

        response = self.deactivate()

        self.assertEqual(response.status_code, 200)

        self.other_user.refresh_from_db()

        self.assertTrue(
            self.other_user.is_active
        )
