from django.urls import path
from . import views

urlpatterns=[
    path('products/',views.getProducts),
    path('products/<int:pk>/',views.getProduct),

    path('orders/add/',views.createOrder),
    path('orders/my/',views.getMyOrders),
    path('orders/buynow/',views.buyNowOrder),
]
