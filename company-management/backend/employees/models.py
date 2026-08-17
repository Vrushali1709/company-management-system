from django.db import models
from companies.models import Company, Branch


class Employee(models.Model):

    POST_CHOICES = [
        ("Admin", "Admin"),
        ("Manager", "Manager"),
        ("HR", "HR"),
        ("Developer", "Developer"),
        ("Designer", "Designer"),
        ("Accountant", "Accountant"),
        ("Sales", "Sales"),
        ("Executive", "Executive"),
    ]

    STATUS_CHOICES = [
        ("Active", "Active"),
        ("Inactive", "Inactive"),
    ]

    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)

    employee_code = models.CharField(
        max_length=50,
        unique=True
    )

    email = models.EmailField()

    phone = models.CharField(
        max_length=20,
        blank=True,
        null=True
    )

    company = models.ForeignKey(
        Company,
        on_delete=models.CASCADE,
        related_name="employees"
    )

    branch = models.ForeignKey(
        Branch,
        on_delete=models.CASCADE,
        related_name="employees"
    )

    post = models.CharField(
        max_length=50,
        choices=POST_CHOICES,
        default="Employee"
    )

    joining_date = models.DateField(
        blank=True,
        null=True
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="Active"
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    def __str__(self):
        return f"{self.first_name} {self.last_name}"