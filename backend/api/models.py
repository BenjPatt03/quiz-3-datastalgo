from django.db import models


class Service(models.Model):
	service_name = models.CharField(max_length=200)
	description = models.TextField()
	rating = models.DecimalField(max_digits=3, decimal_places=1)
	price = models.DecimalField(max_digits=10, decimal_places=2)
	duration_of_service = models.CharField(max_length=120)
	sample_image = models.URLField(max_length=500)
	name_of_the_expert = models.CharField(max_length=200)

	def __str__(self):
		return f"{self.service_name} by {self.name_of_the_expert}"
