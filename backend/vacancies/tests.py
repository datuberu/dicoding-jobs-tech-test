from django.core.exceptions import ValidationError
from django.test import TestCase

from rest_framework import status
from rest_framework.test import APITestCase

from .models import Vacancy


class VacancyModelTest(TestCase):
    def test_invalid_salary_range_raises_validation_error(self):
        vacancy = Vacancy(
            title="Backend Engineer",
            company_name="Dicoding",
            location="Jakarta",
            employment_type="full_time",
            workplace_type="hybrid",
            description="Build backend services.",
            requirements="Basic Python knowledge.",
            salary_min=10_000_000,
            salary_max=5_000_000,
        )

        with self.assertRaises(ValidationError):
            vacancy.full_clean()


class VacancyAPITest(APITestCase):
    def setUp(self):
        self.vacancy = Vacancy.objects.create(
            title="Frontend Engineer",
            company_name="Dicoding",
            location="Jakarta",
            employment_type="full_time",
            workplace_type="hybrid",
            description="Build frontend applications.",
            requirements="Basic web development knowledge.",
        )

    def test_get_vacancy_list(self):
        response = self.client.get("/api/v1/vacancies/")

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(
            response.data[0]["title"],
            "Frontend Engineer",
        )

    def test_get_vacancy_detail(self):
        response = self.client.get(
            f"/api/v1/vacancies/{self.vacancy.id}/"
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(
            response.data["title"],
            "Frontend Engineer",
        )

    def test_search_vacancy_by_title(self):
        Vacancy.objects.create(
            title="Product Designer",
            company_name="Design Company",
            location="Bandung",
            employment_type="full_time",
            workplace_type="onsite",
            description="Design digital products.",
            requirements="Basic UI UX knowledge.",
        )

        response = self.client.get(
            "/api/v1/vacancies/?search=frontend"
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(
            response.data[0]["title"],
            "Frontend Engineer",
        )

    def test_create_vacancy(self):
        data = {
            "title": "Data Engineer",
            "company_name": "Dicoding",
            "location": "Jakarta",
            "employment_type": "full_time",
            "workplace_type": "hybrid",
            "description": "Build data pipelines.",
            "requirements": "Basic Python and SQL knowledge.",
            "salary_min": 5_000_000,
            "salary_max": 10_000_000,
        }

        response = self.client.post(
            "/api/v1/vacancies/",
            data,
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED,
        )
        self.assertEqual(
            Vacancy.objects.count(),
            2,
        )
        self.assertEqual(
            response.data["title"],
            "Data Engineer",
        )

    def test_invalid_salary_returns_400(self):
        data = {
            "title": "Invalid Salary Job",
            "company_name": "Dicoding",
            "location": "Jakarta",
            "employment_type": "full_time",
            "workplace_type": "hybrid",
            "description": "Testing validation.",
            "requirements": "Testing only.",
            "salary_min": 10_000_000,
            "salary_max": 5_000_000,
        }

        response = self.client.post(
            "/api/v1/vacancies/",
            data,
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST,
        )