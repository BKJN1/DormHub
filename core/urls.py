from django.urls import path
from .views import product_list, request_list, ProductDetail, RequestResponseView, accept_request, my_products, category_list
from .views import RequestDetail
from .views import profile_view
from .views import register_view
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import ProfileView
from .views import CategoryView

urlpatterns = [
    path('products/', product_list),
    path('products/<int:pk>/', ProductDetail.as_view()),
    path('categories/', category_list),
    path('categories2/', CategoryView.as_view()),

    path('requests/', request_list),
    path('responses/', RequestResponseView.as_view()),
    path('requests/<int:pk>/', RequestDetail.as_view()),
    path('requests/<int:pk>/accept/', accept_request),
    path('my-products/', my_products),
    path('profile/', profile_view),
    path('login/', TokenObtainPairView.as_view()),
    path('register/', register_view),
    path('profile/', ProfileView.as_view()),

    path('api/token/', TokenObtainPairView.as_view()),
    path('api/token/refresh/', TokenRefreshView.as_view()),
]