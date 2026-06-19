from django.db import models

# Create your models here.
class order(models.Model):
    name = models.CharField(max_length=100)
    quantity = models.IntegerField()
    price = models.FloatField()
    total_price = models.FloatField()
    payment_date = models.DateField()
    payment_status = models.CharField(max_length=100)

class order_item(models.Model):
    order_id = models.IntegerField()
    order_details = models.TextField()