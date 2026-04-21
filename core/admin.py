from django.contrib import admin
from .models import Product, Category, Request, RequestResponse

admin.site.register(Product)
admin.site.register(Category)
admin.site.register(Request)
admin.site.register(RequestResponse)