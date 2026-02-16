from rest_framework import serializers
from .models import Category, Visualization

class CategorySerializer(serializers.ModelSerializer):
    #dei punda intha class uh,converts Catergory model <-> JSON
    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'description']

class VisualizationSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    #dei punda intha class uh,converts Visualization model <-> JSON
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(),
        source="category",      # maps category_id -> category field
        write_only=True,        # only used for input, not output
    )

    class Meta:
        model = Visualization
        fields = [
            "id",
            "title",
            "slug",
            "leetcode_id",
            "difficulty",
            "pattern",
            "short_intro",
            "github_url",
            "category",      # output
            "category_id",   # input
            "created_at",
            "updated_at",
        ]