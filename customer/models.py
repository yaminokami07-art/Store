from django.db import models

# Create your models here.

class customer(models.Model):
    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    email = models.EmailField()

class address(models.Model):
    temporary_address = models.TextField()
    permanent_address = models.TextField()
    ward = models.TextField()
    city = models.CharField(max_length=100)
    locality = models.CharField(max_length=100)
