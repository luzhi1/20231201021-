from django.http import JsonResponse, Http404, HttpResponse
from django.shortcuts import render
import time

def index(request):
    return render(request, 'index.html')

texts = ["Text 1", "Text 2", "Text 3"]

def section(request, num):
    if 1 <= num <= 3:
        return HttpResponse(texts[num - 1])
    else:
        raise Http404("No such section")

def posts(request):
    start = int(request.GET.get("start") or 0)
    end = int(request.GET.get("end") or (start + 19))
    data = [f"Post #{i}" for i in range(start, end + 1)]
    time.sleep(0.5)
    return JsonResponse({"posts": data})
