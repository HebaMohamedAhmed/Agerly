from django.urls import path
from . import views

urlpatterns = [
    path('book/<int:car_id>/', views.create_booking, name='create-booking'),
    path('my-bookings/', views.my_bookings, name='my-bookings'),
]