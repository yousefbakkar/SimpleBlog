from django.shortcuts import render, redirect
from django.contrib.auth.models import User
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from .models import Post, Comment


def home(request):
    posts = Post.objects.all()

    return render(
        request,
        'home.html',
        {'posts': posts}
    )


@login_required
def post_details(request, id):
    post = Post.objects.get(id=id)

    if request.method == 'POST':
        Comment.objects.create(
            body=request.POST['body'],
            user=request.user,
            post=post
        )

        return redirect('post_details', id=id)

    return render(
        request,
        'post_details.html',
        {'post': post}
    )

def register(request):
    if request.method == 'POST':
        username = request.POST['username']
        password = request.POST['password']

        User.objects.create_user(
            username=username,
            password=password
        )

        return redirect('login')

    return render(request, 'register.html')


def login_view(request):
    if request.method == 'POST':
        username = request.POST['username']
        password = request.POST['password']

        user = authenticate(
            request,
            username=username,
            password=password
        )

        if user is not None:
            login(request, user)

            return redirect('home')

    return render(request, 'login.html')


def logout_view(request):
    logout(request)

    return redirect('home')


@login_required
def add_post(request):
    if request.method == 'POST':
        title = request.POST['title']
        body = request.POST['body']

        Post.objects.create(
            title=title,
            body=body,
            user=request.user
        )

        return redirect('home')

    return render(request, 'add_post.html')