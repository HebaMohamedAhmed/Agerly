
from django.shortcuts import render, get_object_or_404
from .models import Car


def car_list(request):
    cars = Car.objects.all()

    return render(request, 'cars/home.html', {
        'cars': cars,
        'available_count': cars.filter(is_available=True).count(),
    })


def car_details(request, car_id):
    car = get_object_or_404(Car, id=car_id)

    return render(request, 'cars/car-details.html', {
        'car': car
    })
