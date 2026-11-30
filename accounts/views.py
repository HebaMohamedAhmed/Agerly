from django.shortcuts import render

# Create your views here.
from django.shortcuts import render, redirect
from django.contrib.auth import login
from django.contrib.auth.views import LoginView

from .forms import LoginForm, RegisterForm


class UserLoginView(LoginView):
    template_name = 'accounts/login.html'
    authentication_form = LoginForm


def register(request):

    if request.method == 'POST':
        form = RegisterForm(request.POST)

        if form.is_valid():
            user = form.save()

            # Log the user in after successful registration
            login(request, user)

            return redirect('/')

    else:
        form = RegisterForm()

    return render(request, 'accounts/register.html', {
        'form': form
    })