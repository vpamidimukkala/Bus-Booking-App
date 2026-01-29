from .views import *
from django.urls import path

urlpatterns = [
    path('buses/', BusListCreateView.as_view(), name ='buslist'),
    path('buses/<int:pk>/',BusDetailView.as_view(), name = 'bus-details'),
    path('register/', RegisterView.as_view(), name = 'register'),
    path('login/', LoginView.as_view(), name = 'login'),
    path('user/<int:user_id>/bookings/', UserBookingView.as_view(), name='user-bookings'),
    path('booking/', BookingView.as_view(), name = 'booking')
]
