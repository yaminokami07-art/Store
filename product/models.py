from django.db import models

# Create your models here.
class product(models.Model):
    name = models.CharField(max_length=200)
    price = models.FloatField()
    quantity = models.IntegerField()
    description = models.TextField()
    paid = models.BooleanField(default=False)
    stock = models.IntegerField()

class category(models.Model):
    name = models.CharField(max_length=200)
    description = models.TextField()
    isactive = models.BooleanField(default=True)
    caegory_id = models.IntegerField()


class brand (models.Model):
    name = models.CharField(max_length=200)
    description = models.TextField()
    brand_id = models.ForeignKey(category, on_delete=models.CASCADE)

class order(models.Model):
    description = models.TextField()
    quantity = models.IntegerField()
    total_price = models.FloatField()
    order_id = models.IntegerField()
    product_brand = models.ForeignKey(brand, on_delete=models.CASCADE)
    brand_id = models.ForeignKey(category, on_delete=models.CASCADE)