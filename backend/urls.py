from django.urls import path # type: ignore
from .views import *

urlpatterns = [
    path('signup/', view=signUP, name='signup'),
    path('login/', view=login, name='login')
]

