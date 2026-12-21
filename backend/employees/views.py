
from rest_framework import viewsets, permissions, filters
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.exceptions import PermissionDenied
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.permissions import IsAuthenticated
from django.db.models import Sum, Max
from rest_framework.views import APIView

from .models import Employee
from .serializers import EmployeeSerializer


class EmployeeViewSet(viewsets.ModelViewSet):
    serializer_class = EmployeeSerializer

    filter_backends = [
        filters.SearchFilter,
        filters.OrderingFilter,
        DjangoFilterBackend
    ]

    search_fields = ['name', 'email', 'department']
    ordering_fields = ['name', 'salary']
    filterset_fields = ['department']

    def get_queryset(self):
        user = self.request.user

        # Superuser can see all employees
        if user.is_superuser:
            return Employee.objects.all().order_by('-id')

        # Normal employee can see only their own record
        return Employee.objects.filter(user=user).order_by('-id')

    def get_permissions(self):
        return [IsAuthenticated()]

    def perform_create(self, serializer):
        if not self.request.user.is_superuser:
            raise PermissionDenied("Only admin can add employees.")

        serializer.save()

    def perform_update(self, serializer):
        # Employee can update only their own record.
        # Serializer will protect salary and department.
        serializer.save()

    def perform_destroy(self, instance):
        if not self.request.user.is_superuser:
            raise PermissionDenied("Only admin can delete employees.")

        instance.delete()


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def current_user(request):
    user = request.user

    return Response({
        "username": user.username,
        "is_superuser": user.is_superuser
    })


class DashboardStatsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        if request.user.is_superuser:
            employees = Employee.objects.all()
        else:
            employees = Employee.objects.filter(user=request.user)

        total_employees = employees.count()
        total_departments = employees.values("department").distinct().count()
        total_salary = employees.aggregate(Sum("salary"))["salary__sum"] or 0
        highest_salary = employees.aggregate(Max("salary"))["salary__max"] or 0

        return Response({
            "total_employees": total_employees,
            "total_departments": total_departments,
            "total_salary": total_salary,
            "highest_salary": highest_salary,
        })
