from django.core.management.base import BaseCommand

from api.models import Service


class Command(BaseCommand):
    help = "Seed the database with sample HVAC services"

    def handle(self, *args, **options):
        services = [
            {
                "service_name": "AC Installation",
                "description": "Complete installation of split or central AC systems with load calculation and safety checks.",
                "rating": 4.8,
                "price": 350.00,
                "duration_of_service": "4-6 hours",
                "sample_image": "https://images.unsplash.com/photo-1581578731548-c64695cc6952",
                "name_of_the_expert": "Liam Parker",
            },
            {
                "service_name": "AC Maintenance",
                "description": "Seasonal tune-up including coil cleaning, filter replacement, and performance testing.",
                "rating": 4.6,
                "price": 120.00,
                "duration_of_service": "1-2 hours",
                "sample_image": "https://images.unsplash.com/photo-1581092160607-ee22621dd758",
                "name_of_the_expert": "Sophia Nguyen",
            },
            {
                "service_name": "Refrigerant Recharge",
                "description": "Leak check and refrigerant top-up to restore optimal cooling performance.",
                "rating": 4.5,
                "price": 180.00,
                "duration_of_service": "1-2 hours",
                "sample_image": "https://images.unsplash.com/photo-1581092334394-f9132b34e55a",
                "name_of_the_expert": "Ethan Roberts",
            },
            {
                "service_name": "Duct Cleaning",
                "description": "Deep duct cleaning to remove dust, allergens, and improve air quality.",
                "rating": 4.7,
                "price": 240.00,
                "duration_of_service": "2-3 hours",
                "sample_image": "https://images.unsplash.com/photo-1597007728195-3fe37f1b9f1c",
                "name_of_the_expert": "Ava Martinez",
            },
            {
                "service_name": "Thermostat Installation",
                "description": "Install and configure smart or programmable thermostats for energy savings.",
                "rating": 4.9,
                "price": 95.00,
                "duration_of_service": "45-90 minutes",
                "sample_image": "https://images.unsplash.com/photo-1581090700227-1e37b190418e",
                "name_of_the_expert": "Noah Kim",
            },
            {
                "service_name": "Ventilation Inspection",
                "description": "Full ventilation inspection with airflow testing and recommendations.",
                "rating": 4.4,
                "price": 110.00,
                "duration_of_service": "1 hour",
                "sample_image": "https://images.unsplash.com/photo-1558002038-1055907df827",
                "name_of_the_expert": "Mia Johnson",
            },
        ]

        created_count = 0
        for data in services:
            _, created = Service.objects.get_or_create(
                service_name=data["service_name"], defaults=data
            )
            if created:
                created_count += 1

        self.stdout.write(self.style.SUCCESS(f"Seeded {created_count} services."))
