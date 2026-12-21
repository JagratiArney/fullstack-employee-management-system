
from rest_framework import serializers
from .models import Employee


class EmployeeSerializer(serializers.ModelSerializer):

    username = serializers.CharField(
        source='user.username',
        read_only=True
    )

    class Meta:
        model = Employee
        fields = '__all__'
        read_only_fields = ['user', 'created_at']

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)

        request = self.context.get('request')

        if request and not request.user.is_superuser:
            self.fields['department'].read_only = True
            self.fields['salary'].read_only = True
            self.fields['is_active'].read_only = True
