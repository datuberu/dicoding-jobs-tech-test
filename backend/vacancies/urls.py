from rest_framework.routers import DefaultRouter

from .views import VacancyViewSet


router = DefaultRouter()
router.register("vacancies", VacancyViewSet, basename="vacancy")

urlpatterns = router.urls