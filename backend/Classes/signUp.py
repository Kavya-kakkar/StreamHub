from django.contrib.auth.hashers import make_password
from django.http import JsonResponse
from ..models import Users
from mongoengine import connect

class SignUp:
    # Function to sign up
    @staticmethod
    def sign_up(request):
        # Getting user entered email and password.
        user_email = request.POST.get('email')
        user_password = request.POST.get('password')

        # Checking user entered email and password.
        if (not user_email) or (not user_password): 
            return JsonResponse({'error': 'Email or password are not given.'})
        
        if (not SignUp.__checkPasswordLength(user_password)):
            return JsonResponse({'error': 'Password must be 8 character long.'})
        
        # Trying to register user.
        try:
            hash_password = make_password(user_password)
            connect(db = 'auth', host = 'localhost', port = 27017)
            user = Users(email = user_email, password = hash_password)
            user.save()
            return JsonResponse({'success': 'Registeration was successful'})
        
        except Exception:
            print(f"Exception: {Exception}")
            return JsonResponse({'error': 'Something went wrong.'})


    # Function to check the password length.
    def __checkPasswordLength(password):
        return len(password) >= 8
        
