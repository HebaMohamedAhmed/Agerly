from django.contrib import admin
from .models import Car


@admin.register(Car)
class CarAdmin(admin.ModelAdmin):
    list_display = (
        'brand',
        'model',
        'year',
        'price_per_day',
        'is_available',
    )

    list_filter = (
        'brand',
        'fuel_type',
        'transmission',
        'is_available',
    )

    search_fields = ('brand', 'model')

    list_editable = ('is_available',)