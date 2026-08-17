from rest_framework import serializers
from .models import Department


class DepartmentSerializer(serializers.ModelSerializer):

    company_name = serializers.CharField(
        source="company.name",
        read_only=True
    )

    branch_name = serializers.CharField(
        source="branch.name",
        read_only=True
    )

    class Meta:
        model = Department
        fields = [
            "id",
            "company",
            "company_name",
            "branch",
            "branch_name",
            "name",
            "code",
            "description",
            "created_at",
            "updated_at",
        ]