from django.db import models
from django.contrib.auth.models import User

class Product(models.Model):
    name=models.CharField(max_length=200)
    price=models.FloatField()
    description=models.TextField()
    image=models.ImageField(upload_to='products/')
    countInStock=models.IntegerField()

    def __str__(self):
        return self.name


class Order(models.Model):
    user=models.ForeignKey(User,on_delete=models.CASCADE)
    totalPrice=models.FloatField()
    createdAt=models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return str(self.id)


class OrderItem(models.Model):
    order=models.ForeignKey(Order,on_delete=models.CASCADE)
    product=models.ForeignKey(Product,on_delete=models.CASCADE)
    name=models.CharField(max_length=200)
    price=models.FloatField()
    qty=models.IntegerField(default=1)
