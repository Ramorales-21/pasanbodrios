from django.shortcuts import render

def index(request):
    # 🔹 Como tu plantilla está dentro de templates/chatIA/
    return render(request, 'chatIA/index.html')