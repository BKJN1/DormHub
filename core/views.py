
from rest_framework.response import Response
from rest_framework import status
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import PermissionDenied
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.contrib.auth.models import User
from rest_framework.permissions import BasePermission
from rest_framework.viewsets import ModelViewSet
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import api_view

from .models import Product, Category, Request, RequestResponse
from .serializers import (
    ProductSerializer,
    CategorySerializer,
    RequestSerializer,
    RequestResponseSerializer
)


# 🔹 FBV (как требуют)

@api_view(['GET', 'POST'])
def product_list(request):
    if request.method == 'GET':
        products = Product.objects.all()
        serializer = ProductSerializer(products, many=True)
        return Response(serializer.data)

    if request.method == 'POST':
        if not request.user.is_authenticated:
            return Response({"error": "Login required"}, status=401)

        serializer = ProductSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(owner=request.user)
            return Response(serializer.data)

        # 🔥 ВАЖНО: ДОБАВЬ ЭТО
        return Response(serializer.errors, status=400)


@api_view(['GET', 'POST'])
def request_list(request):
    if request.method == 'GET':
        requests = Request.objects.all()
        serializer = RequestSerializer(requests, many=True)
        return Response(serializer.data)

    if request.method == 'POST':
        if not request.user.is_authenticated:
            return Response({"error": "Login required"}, status=401)

        serializer = RequestSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(owner=request.user)
            return Response(serializer.data)

        return Response(serializer.errors, status=400)
    
@api_view(['GET', 'POST'])
def product_list(request):
    if request.method == 'GET':
        products = Product.objects.all()
        serializer = ProductSerializer(products, many=True)
        return Response(serializer.data)

    if request.method == 'POST':
        if not request.user.is_authenticated:
            return Response({"error": "Login required"}, status=401)

        serializer = ProductSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(owner=request.user)
            return Response(serializer.data)

        return Response(serializer.errors, status=400)

@api_view(['GET', 'PUT'])
@permission_classes([IsAuthenticated])
def profile_view(request):
    user = request.user

    if request.method == 'GET':
        return Response({
            'username': user.username,
            'email': user.email
        })

    elif request.method == 'PUT':
        user.username = request.data.get('username', user.username)
        user.email = request.data.get('email', user.email)
        user.save()

        return Response({
            'username': user.username,
            'email': user.email
        })
    
from django.utils import timezone

@api_view(['POST'])
def accept_request(request, pk):
    req = Request.objects.get(id=pk)

    if req.is_active:
        req.is_active = False
        req.accepted_by = request.user
        req.accepted_at = timezone.now()  # 🔥 ВАЖНО
        req.save()

    return Response({'status': 'accepted'})

@api_view(['GET'])
def my_products(request):
    if not request.user.is_authenticated:
        return Response({"error": "Login required"}, status=401)

    products = Product.objects.filter(owner=request.user)
    serializer = ProductSerializer(products, many=True)
    return Response(serializer.data)

@api_view(['POST'])
def register_view(request):
    username = request.data.get('username')
    email = request.data.get('email')
    password = request.data.get('password')

    if User.objects.filter(username=username).exists():
        return Response({'error': 'Username already exists'}, status=400)

    user = User.objects.create_user(
        username=username,
        email=email,
        password=password
    )

    return Response({'message': 'User created successfully'})

@api_view(['GET'])
def category_list(request):
    categories = Category.objects.all()
    serializer = CategorySerializer(categories, many=True)
    return Response(serializer.data)

# 🔹 CBV (как требуют)

class ProductDetail(APIView):
    permission_classes = [IsAuthenticated]

    def get_object(self, pk):
        return Product.objects.get(id=pk)

    def get(self, request, pk):
        product = self.get_object(pk)
        serializer = ProductSimpleSerializer(products, many=True)
        return Response(serializer.data)

    def put(self, request, pk):
        product = self.get_object(pk)

        if product.owner != request.user:
            raise PermissionDenied("Это не твой товар")

        serializer = ProductSerializer(product, data=request.data)
        if serializer.is_valid():
            serializer.save(owner=request.user)
            return Response(serializer.data)
        return Response(serializer.errors, status=400)

    def delete(self, request, pk):
        product = self.get_object(pk)

        if product.owner != request.user:
            raise PermissionDenied("Это не твой товар")

        product.delete()
        return Response(status=204)


class RequestDetail(APIView):
    permission_classes = [IsAuthenticated]

    def get_object(self, pk):
        return Request.objects.get(id=pk)

    def get(self, request, pk):
        req = self.get_object(pk)
        serializer = RequestSerializer(req)
        return Response(serializer.data)

    def put(self, request, pk):
        req = self.get_object(pk)

        if req.owner != request.user:
            raise PermissionDenied("Это не твоя заявка")

        serializer = RequestSerializer(req, data=request.data)
        if serializer.is_valid():
            serializer.save(owner=request.user)
            return Response(serializer.data)
        return Response(serializer.errors, status=400)

    def delete(self, request, pk):
        req = self.get_object(pk)

        if req.owner != request.user:
            raise PermissionDenied("Это не твоя заявка")

        req.delete()
        return Response(status=204)

class RequestResponseView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        responses = RequestResponse.objects.all()
        data = [
            {
                "id": r.id,
                "request": r.request.id,
                "responder": r.responder.username,
                "message": r.message,
                "created_at": r.created_at
            }
            for r in responses
        ]
        return Response(data)

    
    def post(self, request):
        if not request.user.is_authenticated:
            return Response({"error": "Login required"}, status=401)

        serializer = RequestResponseSerializer(data=request.data)
        if serializer.is_valid():
            r = RequestResponse.objects.create(
            request_id=serializer.validated_data['request'],
            responder=request.user,
            message=serializer.validated_data['message']
        )
            return Response({
            "id": r.id,
            "message": r.message
        })
        return Response(serializer.errors, status=400)
    

class ProductViewSet(ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)
    
    def get_permissions(self):
        if self.action in ['update', 'destroy']:
            return [IsOwner()]
        return [IsAuthenticated()]

class IsOwner(BasePermission):
    def has_object_permission(self, request, view, obj):
        return obj.owner == request.user

class RequestViewSet(ModelViewSet):
    queryset = Request.objects.all()
    serializer_class = RequestSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)
    
    def get_permissions(self):
        if self.action in ['update', 'destroy']:
            return [IsOwner()]
        return [IsAuthenticated()]

class ProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response({
            "username": request.user.username,
            "email": request.user.email
        })

    def put(self, request):
        user = request.user

        user.username = request.data.get('username', user.username)
        user.email = request.data.get('email', user.email)
        user.save()

        return Response({
            "username": user.username,
            "email": user.email
        })

class CategoryView(APIView):

    def get(self, request):
        categories = Category.objects.all()
        serializer = CategorySerializer(categories, many=True)
        return Response(serializer.data)