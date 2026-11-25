from rest_framework import serializers

from .models import ContactMessage


class ContactMessageSerializer(serializers.ModelSerializer):

    website = serializers.CharField(
        required=False,
        allow_blank=True,
        write_only=True,
        max_length=250
    )

    class Meta:
        model = ContactMessage

        fields = [
            "full_name",
            "email",
            "category",
            "subject",
            "message",
            "website",
        ]

        extra_kwargs = {
            "full_name": {
                "min_length": 2,
                "required": True,
            },
            "email": {
                "required": True,
            },
            "category": {
                "required": True,
            },
            "subject": {
                "min_length": 5,
                "required": True,
            },
            "message": {
                "min_length": 20,
                "max_length": 3000,
                "required": True,
            },
        }

    def validate_full_name(self, value):
        value = " ".join(value.split())

        if len(value) < 2:
            raise serializers.ValidationError(
                "Please enter your full name."
            )

        return value

    def validate_email(self, value):
        return value.strip().lower()

    def validate_subject(self, value):
        value = " ".join(value.split())

        if len(value) < 5:
            raise serializers.ValidationError(
                "Subject must contain at least 5 characters."
            )

        return value

    def validate_message(self, value):
        value = value.strip()

        if len(value) < 20:
            raise serializers.ValidationError(
                "Message must contain at least 20 characters."
            )

        return value

    def validate_website(self, value):
        if value.strip():
            raise serializers.ValidationError(
                "Unable to submit this message."
            )

        return value

    def validate(self, attrs):

        allowed_fields = {
            "full_name",
            "email",
            "category",
            "subject",
            "message",
            "website",
        }

        unknown_fields = (
            set(self.initial_data.keys()) - allowed_fields
        )

        if unknown_fields:
            raise serializers.ValidationError(
                "Unsupported fields were provided."
            )

        return attrs

    def create(self, validated_data):

        validated_data.pop("website", None)

        return ContactMessage.objects.create(
            **validated_data
        )