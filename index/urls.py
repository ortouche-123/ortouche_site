from django.urls import path
from . import views
app_name = "index"
urlpatterns = [
    path('', views.home, name="home"),
    path('campagne/', views.gallery, name='campagnes'),
    path('contact/', views.contact, name='contact'),
    path('Page_inexistante/', views.error, name='error'),
    path('media/create/', views.create_media, name='post'),
]
