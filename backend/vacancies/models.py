from django.core.exceptions import ValidationError
from django.db import models


class Vacancy(models.Model):
    class EmploymentType(models.TextChoices):
        FULL_TIME = "full_time", "Full Time"
        PART_TIME = "part_time", "Part Time"
        CONTRACT = "contract", "Contract"
        INTERNSHIP = "internship", "Internship"

    class WorkplaceType(models.TextChoices):
        ONSITE = "onsite", "On-site"
        HYBRID = "hybrid", "Hybrid"
        REMOTE = "remote", "Remote"

    title = models.CharField(max_length=200)
    company_name = models.CharField(max_length=200)
    company_logo_url = models.URLField(blank=True)

    location = models.CharField(max_length=200)

    employment_type = models.CharField(
        max_length=20,
        choices=EmploymentType.choices,
    )
    workplace_type = models.CharField(
        max_length=20,
        choices=WorkplaceType.choices,
    )

    description = models.TextField()
    requirements = models.TextField()

    salary_min = models.PositiveBigIntegerField(
        null=True,
        blank=True,
    )
    salary_max = models.PositiveBigIntegerField(
        null=True,
        blank=True,
    )
    salary_currency = models.CharField(
        max_length=3,
        default="IDR",
    )

    application_deadline = models.DateField(
        null=True,
        blank=True,
    )

    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return self.title

    def clean(self):
        if (
            self.salary_min is not None
            and self.salary_max is not None
            and self.salary_min > self.salary_max
        ):
            raise ValidationError(
                "Minimum salary cannot exceed maximum salary."
            )