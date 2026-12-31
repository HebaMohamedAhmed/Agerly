from django.core.management.base import BaseCommand
from cars.models import Car


CARS = [
    (1, "BMW", "5 Series", "bmw.jpg", 2023, "18,000 km", "Black", "Petrol", 5, 120, True),
    (2, "Mercedes-Benz", "C-Class", "mercedes.jpg", 2023, "15,000 km", "White", "Petrol", 5, 130, True),
    (3, "Audi", "A6", "audi.jpg", 2022, "22,000 km", "Black", "Petrol", 5, 115, False),
    (4, "Toyota", "Camry", "toyota.jpg", 2023, "20,000 km", "White", "Petrol", 5, 75, True),
    (5, "Hyundai", "Elantra", "hyundai.jpg", 2022, "25,000 km", "Silver", "Petrol", 5, 60, True),
    (6, "Kia", "Sportage", "kia.jpg", 2023, "19,000 km", "Beige", "Petrol", 5, 85, False),
    (7, "Nissan", "Sunny", "nissan.jpg", 2022, "30,000 km", "Blue", "Petrol", 5, 45, True),
    (8, "Jeep", "Wrangler", "jeep.jpg", 2023, "16,000 km", "Black", "Petrol", 5, 140, True),
    (9, "Range Rover", "Sport", "range-rover.jpg", 2023, "12,000 km", "White", "Petrol", 5, 180, False),
    (10, "Porsche", "911", "porsche.jpg", 2023, "8,000 km", "Yellow", "Petrol", 2, 250, True),
    (11, "Tesla", "Model 3", "tesla.jpg", 2023, "14,000 km", "White", "Electric", 5, 110, True),
    (12, "Volkswagen", "Golf", "volkswagen.jpg", 2022, "21,000 km", "Black", "Petrol", 5, 65, True),
    (13, "Honda", "Civic", "honda.jpg", 2022, "24,000 km", "Grey", "Petrol", 5, 70, False),
    (14, "Mazda", "CX-5", "mazda.jpg", 2023, "17,000 km", "Red", "Petrol", 5, 90, True),
    (15, "Ford", "Mustang", "ford.jpg", 2023, "10,000 km", "Black", "Petrol", 4, 160, True),
    (16, "Chevrolet", "Camaro", "chevrolet.jpg", 2022, "13,000 km", "Blue", "Petrol", 4, 150, False),
    (17, "Lexus", "ES", "lexus.jpg", 2023, "11,000 km", "Silver", "Petrol", 5, 125, True),
    (18, "Skoda", "Octavia", "skoda.jpg", 2022, "23,000 km", "Grey", "Petrol", 5, 68, True),
    (19, "Mitsubishi", "Outlander", "mitsubishi.jpg", 2023, "19,000 km", "Black", "Petrol", 7, 88, True),
    (20, "Volvo", "XC60", "volvo.jpg", 2023, "9,000 km", "White", "Petrol", 5, 135, False),
    (21, "Peugeot", "3008", "peugeot.jpg", 2022, "26,000 km", "Red", "Petrol", 5, 82, True),
    (22, "Suzuki", "Swift", "suzuki.jpg", 2022, "28,000 km", "Navy Blue", "Petrol", 5, 50, False),
]


class Command(BaseCommand):
    help = "Import the 22 Agerly cars into the database"

    def handle(self, *args, **options):

        for car in CARS:
            (
                external_id,
                brand,
                model,
                image,
                year,
                mileage,
                color,
                fuel,
                seats,
                price,
                available,
            ) = car

            Car.objects.update_or_create(
                external_id=external_id,
                defaults={
                    "brand": brand,
                    "model": model,
                    "image": f"images/{image}",
                    "year": year,
                    "mileage": mileage,
                    "color": color,
                    "fuel_type": fuel,
                    "transmission": "Automatic",
                    "seats": seats,
                    "price_per_day": price,
                    "is_available": available,
                },
            )

        self.stdout.write(
            self.style.SUCCESS(
                f"Successfully imported {len(CARS)} cars."
            )
        )