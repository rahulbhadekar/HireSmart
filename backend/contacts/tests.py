from django.core.cache import cache
from django.urls import reverse

from rest_framework import status
from rest_framework.test import APITestCase

from .models import ContactMessage


class ContactMessageAPITests(APITestCase):

    def setUp(self):

        cache.clear()

        self.url = reverse(
            "contacts:contact-create"
        )

        self.payload = {
            "full_name": "Test User",
            "email": "test@example.com",
            "category": "GENERAL",
            "subject": "HireSmart Support",
            "message": (
                "I would like to learn more about "
                "the HireSmart recruitment platform."
            ),
            "website": "",
        }

    def tearDown(self):
        cache.clear()

    def test_public_message_submission(self):

        response = self.client.post(
            self.url,
            self.payload,
            format="json"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED
        )

        self.assertEqual(
            ContactMessage.objects.count(),
            1
        )

        message = ContactMessage.objects.first()

        self.assertEqual(
            message.status,
            ContactMessage.Status.NEW
        )

    def test_invalid_email(self):

        self.payload["email"] = "invalid-email"

        response = self.client.post(
            self.url,
            self.payload,
            format="json"
        )

        self.assertEqual(response.status_code, 400)

        self.assertEqual(
            ContactMessage.objects.count(),
            0
        )

    def test_missing_full_name(self):

        self.payload.pop("full_name")

        response = self.client.post(
            self.url,
            self.payload,
            format="json"
        )

        self.assertEqual(response.status_code, 400)

    def test_short_message(self):

        self.payload["message"] = "Hello"

        response = self.client.post(
            self.url,
            self.payload,
            format="json"
        )

        self.assertEqual(response.status_code, 400)

    def test_long_message(self):

        self.payload["message"] = "a" * 3001

        response = self.client.post(
            self.url,
            self.payload,
            format="json"
        )

        self.assertEqual(response.status_code, 400)

    def test_invalid_category(self):

        self.payload["category"] = "INVALID"

        response = self.client.post(
            self.url,
            self.payload,
            format="json"
        )

        self.assertEqual(response.status_code, 400)

    def test_honeypot_rejects_spam(self):

        self.payload["website"] = "https://example.com"

        response = self.client.post(
            self.url,
            self.payload,
            format="json"
        )

        self.assertEqual(response.status_code, 400)

        self.assertEqual(
            ContactMessage.objects.count(),
            0
        )

    def test_status_cannot_be_modified(self):

        self.payload["status"] = "RESOLVED"

        response = self.client.post(
            self.url,
            self.payload,
            format="json"
        )

        self.assertEqual(response.status_code, 400)

    def test_admin_notes_cannot_be_submitted(self):

        self.payload["admin_notes"] = "Unauthorized notes"

        response = self.client.post(
            self.url,
            self.payload,
            format="json"
        )

        self.assertEqual(response.status_code, 400)

    def test_public_get_not_allowed(self):

        response = self.client.get(self.url)

        self.assertEqual(response.status_code, 405)

    def test_public_delete_not_allowed(self):

        response = self.client.delete(self.url)

        self.assertEqual(response.status_code, 405)

    def test_response_does_not_expose_personal_data(self):

        response = self.client.post(
            self.url,
            self.payload,
            format="json"
        )

        self.assertEqual(response.status_code, 201)

        self.assertNotIn("email", response.data)

        self.assertNotIn("full_name", response.data)

        self.assertNotIn("admin_notes", response.data)

    def test_rate_limiting(self):

        for _ in range(5):

            response = self.client.post(
                self.url,
                self.payload,
                format="json"
            )

            self.assertEqual(response.status_code, 201)

        response = self.client.post(
            self.url,
            self.payload,
            format="json"
        )

        self.assertEqual(response.status_code, 429)

        self.assertEqual(
            ContactMessage.objects.count(),
            5
        )