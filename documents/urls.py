from django.urls import path
from .views import DocumentUploadView, ChatView

urlpatterns = [
    path('upload/', DocumentUploadView.as_view(), name='file-upload'),
    path('chat/', ChatView.as_view(), name='chat'),
]