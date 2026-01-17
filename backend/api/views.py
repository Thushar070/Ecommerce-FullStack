from rest_framework.decorators import api_view,permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from .models import Product,Order,OrderItem
from .serializers import ProductSerializer,OrderSerializer


# ======================
# PRODUCTS
# ======================

@api_view(['GET'])
def getProducts(request):
    products=Product.objects.all()
    serializer=ProductSerializer(products,many=True)
    return Response(serializer.data)

@api_view(['GET'])
def getProduct(request,pk):
    product=Product.objects.get(id=pk)
    serializer=ProductSerializer(product,many=False)
    return Response(serializer.data)


# ======================
# CART CHECKOUT ORDER
# ======================

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def createOrder(request):
    user=request.user
    data=request.data

    try:
        order=Order.objects.create(
            user=user,
            totalPrice=data['totalPrice']
        )

        for item in data['orderItems']:
            product=Product.objects.get(id=item['product'])

            OrderItem.objects.create(
                order=order,
                product=product,
                name=item['name'],
                price=item['price'],
                qty=item['qty']
            )

            product.countInStock -= item['qty']
            product.save()

        serializer=OrderSerializer(order,many=False)
        return Response(serializer.data,status=status.HTTP_201_CREATED)

    except Exception as e:
        print("CREATE ORDER ERROR:",e)
        return Response(
            {"detail":"Order creation failed"},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


# ======================
# BUY NOW ORDER
# ======================

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def buyNowOrder(request):
    user=request.user
    data=request.data

    try:
        product=Product.objects.get(id=data['productId'])
        qty=int(data.get('qty',1))

        order=Order.objects.create(
            user=user,
            totalPrice=product.price * qty
        )

        OrderItem.objects.create(
            order=order,
            product=product,
            name=product.name,
            price=product.price,
            qty=qty
        )

        product.countInStock -= qty
        product.save()

        return Response(
            {"message":"Order placed successfully"},
            status=status.HTTP_201_CREATED
        )

    except Exception as e:
        print("BUY NOW ERROR:",e)
        return Response(
            {"detail":"Buy now failed"},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


# ======================
# MY ORDERS
# ======================

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def getMyOrders(request):
    orders=Order.objects.filter(user=request.user)
    serializer=OrderSerializer(orders,many=True)
    return Response(serializer.data)
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def buyNowOrder(request):
    user=request.user
    data=request.data

    product=Product.objects.get(id=data['productId'])
    qty=int(data.get('qty',1))

    order=Order.objects.create(
        user=user,
        totalPrice=product.price*qty
    )

    OrderItem.objects.create(
        order=order,
        product=product,
        name=product.name,
        price=product.price,
        qty=qty
    )

    return Response({"message":"Order placed successfully"})
