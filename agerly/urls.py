
from django.contrib import admin
from django.urls import path, include
from cars import views

urlpatterns = [
    path('admin/', admin.site.urls),

    # Authentication
    path('accounts/', include('accounts.urls')),

    # Homepage
    path('', views.car_list, name='home'),

    # Cars
    path('cars/', views.car_list, name='car_list'),
    path('cars/<int:car_id>/', views.car_details, name='car-details'),

    # Orders
    path('orders/', include('orders.urls')),
]

