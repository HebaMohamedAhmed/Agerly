"""
URL configuration for agerly project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.conf import settings
from django.contrib import admin
from django.shortcuts import render
from django.urls import include, path, re_path
from django.views.generic import RedirectView
from django.views.static import serve


def home(request):
    return render(request, 'home.html')


urlpatterns = [
    path('admin/', admin.site.urls),
    path('accounts/', include('accounts.urls')),
    path('', home, name='home'),

    # The car catalogue pages. Only these files and folders are public.
    path('cars/', RedirectView.as_view(url='/index.html#cars')),
    re_path(
        r'^(?P<path>index\.html|style\.css|script\.js)$',
        serve, {'document_root': settings.BASE_DIR},
    ),
    re_path(
        r'^images/(?P<path>.*)$',
        serve, {'document_root': settings.BASE_DIR / 'images'},
    ),
    re_path(
        r'^CarDetails_/(?P<path>.*)$',
        serve, {'document_root': settings.BASE_DIR / 'CarDetails_'},
    ),
]
