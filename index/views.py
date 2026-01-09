from .forms import MediaForm
from django.shortcuts import render, redirect
from django.shortcuts import render
from .models import Media
from django.core.mail import send_mail
from django.conf import settings
# Create your views here.


def home(request):
    return render(request, "pages/index/home.html")


def error(request):
    return render(request, "pages/error.html")


def contact(request):
    success = False

    if request.method == "POST":
        nom = request.POST.get("nom", "")
        email = request.POST.get("email", "")
        sujet = request.POST.get("sujet", "")
        message = request.POST.get("message", "")

        contenu = f"Message de {nom} ({email}):\n\n{message}"

        try:
            send_mail(
                sujet,
                contenu,
                settings.DEFAULT_FROM_EMAIL,
                [settings.ADMIN_EMAIL],
                fail_silently=False,
            )
            success = True
        except Exception as e:
            print("Erreur envoi mail:", e)
            success = False

    return render(request, "pages/contact.html", {"success": success})


def gallery(request):
    query = request.GET.get('q', '')

    medias = Media.objects.all().order_by('-created_at')

    if query:
        medias = medias.filter(title__icontains=query)

    return render(request, 'pages/campagne.html', {
        'medias': medias,
        'query': query
    })


def create_media(request):
    if request.method == 'POST':
        form = MediaForm(request.POST, request.FILES)
        if form.is_valid():
            form.save()
            return redirect('index:post')
    else:
        form = MediaForm()

    return render(request, 'pages/post.html', {
        'form': form
    })
