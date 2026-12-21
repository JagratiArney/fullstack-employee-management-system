from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import EmployeeViewSet, current_user
from .views import DashboardStatsView

router = DefaultRouter()
router.register(r'employees', EmployeeViewSet, basename='employee')

urlpatterns = [
    path('', include(router.urls)),
    path('me/', current_user),  # GET logged-in user info
    path("dashboard-stats/", DashboardStatsView.as_view()),
]
