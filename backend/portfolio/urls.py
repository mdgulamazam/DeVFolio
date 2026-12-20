
from django.urls import path

from .views import (
    ProfileAPIView,
    SkillAPIView,
    SkillDetailAPIView,
    ExperienceAPIView,
    ExperienceDetailAPIView,
    EducationAPIView,
    EducationDetailAPIView,
    ProjectAPIView,
    ProjectDetailAPIView,
)

urlpatterns = [
    # Profile
    path('profile/', ProfileAPIView.as_view(), name='profile'),

    # Skills
    path('skills/', SkillAPIView.as_view(), name='skills'),
    path('skills/<int:pk>/', SkillDetailAPIView.as_view(), name='skill-detail'),

    # Experience
    path('experiences/', ExperienceAPIView.as_view(), name='experiences'),
    path('experiences/<int:pk>/', ExperienceDetailAPIView.as_view(), name='experience-detail'),

    # Education
    path('educations/', EducationAPIView.as_view(), name='educations'),
    path('educations/<int:pk>/', EducationDetailAPIView.as_view(), name='education-detail'),

    # Projects
    path('projects/', ProjectAPIView.as_view(), name='projects'),
    path('projects/<int:pk>/', ProjectDetailAPIView.as_view(), name='project-detail'),
]
