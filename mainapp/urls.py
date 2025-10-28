from django.urls import path
from . import views
urlpatterns = [
    path('', views.home, name='home'),
    path('home', views.home2, name='home2'),
    path('home2', views.home1, name='home1'),
]