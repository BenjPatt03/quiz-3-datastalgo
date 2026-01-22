from django.urls import path
from . import views

urlpatterns = [
    path("services", views.ListView, name="service-list"),
    path("service/<int:pk>", views.DetailView, name="service-detail"),
    path("users", views.UserListView, name="user-list"),
    path("users/profile", views.ProfileView, name="user-profile"),
]
