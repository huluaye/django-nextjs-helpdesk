from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from tickets.views import TicketViewSet

# Create a router and register our viewsets with it.
router = DefaultRouter()
router.register(r'tickets', TicketViewSet)

urlpatterns = [
    # Fixed the admin path here
    path('admin/', admin.site.urls),
    
    # This includes all the routes for the Ticket API (GET, POST, etc.)
    path('api/', include(router.urls)),
]