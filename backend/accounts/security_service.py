
from django.db import transaction
from django.utils import timezone

from rest_framework_simplejwt.token_blacklist.models import (
    OutstandingToken,
    BlacklistedToken,
)


# ==========================================
# Step 251 - JWT Security Service
# ==========================================

@transaction.atomic
def revoke_user_refresh_tokens(user):

    outstanding_tokens = (
        OutstandingToken.objects
        .filter(
            user=user,
            expires_at__gt=timezone.now(),
        )
        .select_for_update()
    )

    revoked_count = 0

    for token in outstanding_tokens:

        _, created = (
            BlacklistedToken.objects.get_or_create(
                token=token
            )
        )

        if created:
            revoked_count += 1

    return revoked_count
