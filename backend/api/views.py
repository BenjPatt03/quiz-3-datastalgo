from django.contrib.auth.models import User
from django.shortcuts import get_object_or_404
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework.response import Response

from .models import Service
from .serializers import ServiceSerializer, UserSerializer


@api_view(["GET"])
def ApiRootView(request):
	return Response(
		{
			"message": "HVAC Services API is running.",
			"routes": {
				"services": "/api/services",
				"service_detail": "/api/service/<id>",
				"users": "/api/users",
				"profile": "/api/users/profile",
				"token": "/api/token/",
				"token_refresh": "/api/token/refresh/",
			},
		}
	)


@api_view(["GET"])
def ListView(request):
	services = Service.objects.all().order_by("id")
	serializer = ServiceSerializer(services, many=True)
	return Response(serializer.data)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def DetailView(request, pk):
	service = get_object_or_404(Service, pk=pk)
	serializer = ServiceSerializer(service)
	return Response(serializer.data)


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsAdminUser])
def UserListView(request):
	users = User.objects.all().order_by("id")
	serializer = UserSerializer(users, many=True)
	return Response(serializer.data)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def ProfileView(request):
	serializer = UserSerializer(request.user)
	return Response(serializer.data)
