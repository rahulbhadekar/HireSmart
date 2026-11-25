
from django.conf import settings
from django.core.exceptions import ImproperlyConfigured
from supabase import create_client, Client


def get_supabase_client() -> Client:

    if not settings.SUPABASE_URL:
        raise ImproperlyConfigured(
            "SUPABASE_URL is missing."
        )

    if not settings.SUPABASE_SECRET_KEY:
        raise ImproperlyConfigured(
            "SUPABASE_SECRET_KEY is missing."
        )

    return create_client(
        settings.SUPABASE_URL,
        settings.SUPABASE_SECRET_KEY
    )
