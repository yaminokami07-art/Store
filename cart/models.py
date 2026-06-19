from django.db import models

# Create your models here.
class cart(models.Model):
    cart_id = models.IntegerField()
    item = models.TextField()
    quantity = models.IntegerField()

class cart_item(models.Model):
    cart_id = models.IntegerField()
    item = models.TextField()

