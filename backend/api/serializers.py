from django.contrib.auth.models import User
from rest_framework import serializers

from .models import Service


class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = [
            "id",
            "service_name",
            "description",
            "rating",
            "price",
            "duration_of_service",
            "sample_image",
            "name_of_the_expert",
        ]


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "first_name", "last_name", "email", "username", "is_staff"]
