from rest_framework import serializers
from .models import Employee


class EmployeeSerializer(serializers.ModelSerializer):

    company_name = serializers.CharField(
        source="company.name",
        read_only=True
    )

    branch_name = serializers.CharField(
        source="branch.name",
        read_only=True
    )

    class Meta:
        model = Employee
        fields = [
            "id",
            "first_name",
            "last_name",
            "employee_code",
            "email",
            "phone",
            "company",
            "company_name",
            "branch",
            "branch_name",
            "post",
            "joining_date",
            "status",
            "created_at",
            "updated_at",
        ]