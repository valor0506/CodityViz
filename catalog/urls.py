from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CategoryViewSet, VisualizationViewSet, dsa_page

router = DefaultRouter()
router.register(r"categories", CategoryViewSet, basename="category")
router.register(r"visualizations", VisualizationViewSet, basename="visualization")

urlpatterns = [
    path("", include(router.urls)),
]
