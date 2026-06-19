from django.shortcuts import render

# Create your views here.
def home(request):
    return render(request,'base.html')

def login(request):
    return render(request,'login.html')

def index(request):
    return render(request,'mainindex.html')

def shops(request):
    return render(request,'shopindex.html')

def hotels(request):
    return render(request,'hotelindex.html')

def events(request):
    return render(request,'event.html')