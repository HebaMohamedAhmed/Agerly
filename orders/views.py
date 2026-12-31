from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from django.utils import timezone
from django.core.exceptions import ValidationError
from datetime import timedelta

from .models import Booking
from cars.models import Car
from decimal import Decimal, ROUND_HALF_UP
from django.db.models import Q

@login_required
def create_booking(request, car_id):

    car = get_object_or_404(Car, id=car_id)

    if request.method == 'POST':

        start_date = request.POST.get('start_date')
        end_date = request.POST.get('end_date')
        rate_type = request.POST.get('rate_type')

        try:
            # Convert submitted dates into datetime objects
            from datetime import datetime

            start_date = datetime.fromisoformat(start_date)
            end_date = datetime.fromisoformat(end_date)

            # Make dates timezone-aware
            start_date = timezone.make_aware(start_date)
            end_date = timezone.make_aware(end_date)

            # Validate dates
            if start_date < timezone.now():
                raise ValidationError("Start date cannot be in the past.")

            if start_date >= end_date:
                raise ValidationError("End date must be after start date.")

            # Calculate rental duration and price
            duration = end_date - start_date
            
            if rate_type == 'Daily':
                days = (duration.total_seconds() / 86400)
                total_price = Decimal(str(days)) * car.price_per_day

            elif rate_type == 'Hourly':
                hours = duration.total_seconds() / 3600
                total_price = Decimal(str(hours)) * car.price_per_hour

            else:
                raise ValidationError("Invalid rental rate.")
            
            total_price = total_price.quantize(
            Decimal('0.01'),
            rounding=ROUND_HALF_UP
            )
            # Create booking
            booking = Booking(
                user=request.user,
                car=car,
                start_date=start_date,
                end_date=end_date,
                rate_type=rate_type,
                total_price=total_price
            )

            booking.save()

            messages.success(request, "Your booking was created successfully!")
            return redirect('my-bookings')
        
        except Exception as error:
            print("BOOKING ERROR:", repr(error))
            messages.error(request, f"Booking failed: {error}")

    return render(request, 'orders/booking_form.html', {
        'car': car
    })
    
@login_required
def my_bookings(request):
    bookings = Booking.objects.filter(
        user=request.user
    ).select_related('car').order_by('-created_at')

    current_bookings = bookings.filter(
        status__in=['Pending', 'Confirmed'],
        end_date__gte=timezone.now()
    )

    booking_history = bookings.filter(
        Q(status__in=['Cancelled', 'Completed']) |
        Q(end_date__lt=timezone.now())
    )

    return render(request, 'orders/my_bookings.html', {
        'current_bookings': current_bookings,
        'booking_history': booking_history,
    })