from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter

from companies.views import CompanyViewSet, BranchViewSet
from employees.views import EmployeeViewSet
from departments.views import DepartmentViewSet


router = DefaultRouter()


# ==============================
# COMPANIES
# ==============================
router.register(
    r"companies",
    CompanyViewSet,
    basename="company"
)


# ==============================
# BRANCHES
# ==============================
router.register(
    r"branches",
    BranchViewSet,
    basename="branch"
)


# ==============================
# EMPLOYEES
# ==============================
router.register(
    r"employees",
    EmployeeViewSet,
    basename="employee"
)


# ==============================
# DEPARTMENTS
# ==============================
router.register(
    r"departments",
    DepartmentViewSet,
    basename="department"
)


urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include(router.urls)),
]