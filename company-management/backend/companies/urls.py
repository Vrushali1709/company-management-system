from rest_framework.routers import DefaultRouter
from .views import CompanyViewSet, BranchViewSet


router = DefaultRouter()

router.register("companies", CompanyViewSet, basename="companies")
router.register("branches", BranchViewSet, basename="branches")


urlpatterns = router.urls