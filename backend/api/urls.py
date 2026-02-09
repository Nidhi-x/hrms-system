from django.urls import path
from . import views

urlpatterns = [
    path("employees/", views.get_employees),
    path("add_employee/", views.add_employee),

    path("attendance/", views.add_attendance),   # POST
    path("get_attendance/", views.get_attendance),  # GET
    path("attendance/<int:emp_id>/", views.get_employee_attendance),  # GET employee attendance history

    path("delete_employee/<int:id>/", views.delete_employee),
]
