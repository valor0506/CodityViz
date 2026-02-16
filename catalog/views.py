from rest_framework import viewsets
from .models import Category, Visualization
from .serializers import CategorySerializer, VisualizationSerializer
from django.shortcuts import render

class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer

class VisualizationViewSet(viewsets.ModelViewSet):
    queryset = Visualization.objects.select_related("category").all()
    serializer_class = VisualizationSerializer

def dsa_page(request):
    return render(request, "catalog/dsa.html")
