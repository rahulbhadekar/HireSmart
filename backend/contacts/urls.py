from django.urls import path

from .views import ContactMessageView


app_name = "contacts"


urlpatterns = [

    path(
        "",
        ContactMessageView.as_view(),
        name="contact-create"
    ),

]