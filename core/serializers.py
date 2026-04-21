from rest_framework import serializers
from .models import Product, Category, Request, RequestResponse


# 🔹 ModelSerializer (как требуют)
class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'


class ProductSerializer(serializers.ModelSerializer):
    owner = serializers.ReadOnlyField(source='owner.username')
    
    class Meta:
        model = Product
        fields = '__all__'


class RequestSerializer(serializers.ModelSerializer):
    accepted_by = serializers.CharField(source='accepted_by.username', read_only=True)
    owner = serializers.CharField(source='owner.username', read_only=True)
    class Meta:
        model = Request
        fields = '__all__'  # 🔥 чтобы не забыть поля

# 🔹 обычный Serializer (как требуют)
class RequestResponseSerializer(serializers.Serializer):
    id = serializers.IntegerField(read_only=True)
    request = serializers.IntegerField()
    responder = serializers.CharField(read_only=True)
    message = serializers.CharField()
    created_at = serializers.DateTimeField(read_only=True)

# 🔥 1. Обычный serializer для Product
class ProductSimpleSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    title = serializers.CharField()
    price = serializers.IntegerField()


# 🔥 2. Обычный serializer для Request
class RequestSimpleSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    title = serializers.CharField()
    is_active = serializers.BooleanField()