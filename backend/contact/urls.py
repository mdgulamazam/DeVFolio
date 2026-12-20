
from django.urls import path

from .views import (
    ContactMessageAPIView,
    ContactMessageListAPIView,
    ContactMessageDetailAPIView,
)


urlpatterns = [
    path('', ContactMessageAPIView.as_view(), name='contact'),
    path('messages/', ContactMessageListAPIView.as_view(), name='contact-message'),
    path('messages/<int:pk>/', ContactMessageDetailAPIView.as_view(), name='contact-message-detail'),
]
