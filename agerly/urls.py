
from django.contrib import admin
from django.urls import path, include
from django.shortcuts import render


def home(request):
    return render(request, 'cars/home.html')


def car_details(request):
    return render(request, 'cars/car-details.html')


urlpatterns = [
    path('admin/', admin.site.urls),
    path('accounts/', include('accounts.urls')),
    path('', home, name='home'),
    path('car-details/', car_details, name='car-details'),
]
