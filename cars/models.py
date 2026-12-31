from django.db import models


class Car(models.Model):

    FUEL_CHOICES = [
        ('Petrol', 'Petrol'),
        ('Diesel', 'Diesel'),
        ('Electric', 'Electric'),
        ('Hybrid', 'Hybrid'),
    ]

    TRANSMISSION_CHOICES = [
        ('Automatic', 'Automatic'),
        ('Manual', 'Manual'),
    ]

    # Original ID from the frontend JavaScript data
    external_id = models.PositiveIntegerField(unique=True, null=True, blank=True)
    brand = models.CharField(max_length=100)
    model = models.CharField(max_length=100)
    year = models.PositiveIntegerField()

    mileage = models.CharField(max_length=50, blank=True, default="")
    color = models.CharField(max_length=50, blank=True, default="")

    fuel_type = models.CharField(
        max_length=20,
        choices=FUEL_CHOICES
    )

    transmission = models.CharField(
        max_length=20,
        choices=TRANSMISSION_CHOICES
    )

    seats = models.PositiveIntegerField(default=5)

    price_per_day = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    price_per_hour = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0
    )

    image = models.CharField(max_length=255)

    is_available = models.BooleanField(default=True)

    description = models.TextField(blank=True)

    def __str__(self):
        return f"{self.brand} {self.model} ({self.year})"