from django.contrib import admin
from .models import Booking

@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'user',
        'car',
        'start_date',
        'end_date',
        'total_price',
        'status',
    )

    list_filter = ('status', 'rate_type', 'created_at')

    search_fields = (
        'user__username',
        'car__brand',
        'car__model',
    )

    readonly_fields = ('created_at',)
