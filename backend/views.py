from django.shortcuts import render
from .Classes.signUp import SignUp


# Function for signup.
def signUP(request):
    if (request.method == 'GET'):
        return render(request, 'sign_up.html')
    
    if (request.method == 'POST'):
        sign_up_result = SignUp.sign_up(request)
        return sign_up_result
    
def login(request):
    return render(request , 'login.html')

