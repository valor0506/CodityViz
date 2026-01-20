from rest_framework import viewsets
from .models import Category, Visualization
from .serializers import CategorySerializer, VisualizationSerializer

class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer

class VisualizationViewSet(viewsets.ModelViewSet):
    queryset = Visualization.objects.select_related("category").all()
    serializer_class = VisualizationSerializer


