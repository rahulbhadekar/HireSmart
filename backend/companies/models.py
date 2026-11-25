from django.db import models


class Company(models.Model):

    name = models.CharField(max_length=255)

    website = models.URLField(blank=True)

    industry = models.CharField(
        max_length=150,
        blank=True
    )

    description = models.TextField(blank=True)

    location = models.CharField(
        max_length=255,
        blank=True
    )

    logo = models.ImageField(
        upload_to="company_logos/",
        blank=True,
        null=True
    )

    def __str__(self):
        return self.name