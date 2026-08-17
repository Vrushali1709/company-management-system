from rest_framework import viewsets

from .models import Company, Branch
from .serializers import CompanySerializer, BranchSerializer


class CompanyViewSet(viewsets.ModelViewSet):
    queryset = Company.objects.all().order_by("-id")
    serializer_class = CompanySerializer


class BranchViewSet(viewsets.ModelViewSet):
    queryset = Branch.objects.select_related("company").all().order_by("-id")
    serializer_class = BranchSerializer