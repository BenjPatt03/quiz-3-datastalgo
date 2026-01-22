from django.contrib import admin

from .models import Service


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
	list_display = (
		"service_name",
		"name_of_the_expert",
		"rating",
		"price",
	)
	search_fields = ("service_name", "name_of_the_expert")
