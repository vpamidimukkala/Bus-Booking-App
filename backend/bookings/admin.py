from django.contrib import admin
from .models import *

# Register your models here.

class BusAdmin(admin.ModelAdmin):
    list_display = ('bus_name', 'number', 'origin', 'destination')

class SeatAdmin(admin.ModelAdmin):
    list_display = ('bus', 'seat_number', 'is_booked')

class BookingAdmin(admin.ModelAdmin):
    list_display = ('user', 'bus', 'seat', 'booking_time')

admin.site.register(Bus, BusAdmin)
admin.site.register(Seat, SeatAdmin)
admin.site.register(Booking, BookingAdmin)