from django.contrib import admin
from django.urls import path, include
from django.views.generic import RedirectView # Add this import
from rest_framework.routers import DefaultRouter
from tickets.views import TicketViewSet

router = DefaultRouter()
router.register(r'tickets', TicketViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
    
    # This line redirects the empty path (http://127.0.0.1:8000/) to the API
    path('', RedirectView.as_view(url='api/tickets/', permanent=False)),
]