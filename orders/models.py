from django.db import models
from django.contrib.auth.models import User
from cars.models import Car
from django.core.exceptions import ValidationError
from django.db.models import Q

class Booking(models.Model):

    STATUS_CHOICES = [
        ('Pending', 'Pending'),
        ('Confirmed', 'Confirmed'),
        ('Cancelled', 'Cancelled'),
        ('Completed', 'Completed'),
    ]

    RATE_CHOICES = [
        ('Daily', 'Daily'),
        ('Hourly', 'Hourly'),
    ]

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='bookings'
    )

    car = models.ForeignKey(
        Car,
        on_delete=models.PROTECT,
        related_name='bookings'
    )

    start_date = models.DateTimeField()
    end_date = models.DateTimeField()

    rate_type = models.CharField(
        max_length=10,
        choices=RATE_CHOICES,
        default='Daily'
    )

    total_price = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='Pending'
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Booking #{self.id} - {self.car}"

    def clean(self):
        from django.utils import timezone
        super().clean()

        # 1. Validate the booking dates
        if self.start_date and self.start_date < timezone.now():
            raise ValidationError(
                    "The booking start date cannot be in the past."
        )
        if self.start_date and self.end_date:
            if self.start_date >= self.end_date:
                raise ValidationError(
                    "The end date must be after the start date."
                )

        # 2. Check whether the car is available
        if self.car_id and self.start_date and self.end_date:

            if not self.car.is_available:
                raise ValidationError(
                    "This car is currently unavailable."
                )

            overlapping_bookings = Booking.objects.filter(
                car=self.car,
                start_date__lt=self.end_date,
                end_date__gt=self.start_date,
                status__in=['Pending', 'Confirmed']
            )

            # Exclude the current booking when editing it
            if self.pk:
                overlapping_bookings = overlapping_bookings.exclude(
                    pk=self.pk
                )

            if overlapping_bookings.exists():
                raise ValidationError(
                    "This car is already booked during the selected dates."
                )


    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)
        
