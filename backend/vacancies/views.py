from rest_framework import filters, viewsets

from .models import Vacancy
from .serializers import VacancySerializer


class VacancyViewSet(viewsets.ModelViewSet):
    queryset = Vacancy.objects.all()
    serializer_class = VacancySerializer

    filter_backends = [filters.SearchFilter]
    search_fields = ["title"]