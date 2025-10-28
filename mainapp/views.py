from django.http import HttpResponse
from django.shortcuts import render

# Create your views here.
def home(request):
    return render(request, 'landing-page.html')

def home2(request):
    return render(request, 'landing-page-modern.html')

def home1(request):
    return render(request, 'home.html')