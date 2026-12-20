
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticatedOrReadOnly
from rest_framework.parsers import JSONParser, MultiPartParser, FormParser

from .models import Profile, Skill, Experience, Education, Project

from .serializers import (
    ProfileSerializer,
    SkillSerializer,
    ExperienceSerializer,
    EducationSerializer,
    ProjectSerializer,
)


# Check Superuser Permission
class AdminAPIView(APIView):
    permission_classes = [IsAuthenticatedOrReadOnly]

    def is_admin(self, request):
        return (
            request.user.is_authenticated
            and request.user.is_superuser
        )


# =========================
# PROFILE API
# =========================

class ProfileAPIView(AdminAPIView):
    parser_classes = [JSONParser, MultiPartParser, FormParser]

    def get(self, request):
        profile = Profile.objects.first()

        if not profile:
            return Response(
                {'message': 'Profile not found.'},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = ProfileSerializer(profile)
        return Response(serializer.data)

    def put(self, request):
        if not self.is_admin(request):
            return Response(
                {'error': 'Only superuser can update profile.'},
                status=status.HTTP_403_FORBIDDEN
            )

        profile = Profile.objects.first()

        if not profile:
            return Response(
                {'message': 'Profile not found.'},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = ProfileSerializer(profile, data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def patch(self, request):
        if not self.is_admin(request):
            return Response(
                {'error': 'Only superuser can update profile.'},
                status=status.HTTP_403_FORBIDDEN
            )

        profile = Profile.objects.first()

        if not profile:
            return Response(
                {'message': 'Profile not found.'},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = ProfileSerializer(
            profile,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


# =========================
# SKILL API
# =========================

class SkillAPIView(AdminAPIView):

    def get(self, request):
        skills = Skill.objects.all()
        serializer = SkillSerializer(skills, many=True)
        return Response(serializer.data)

    def post(self, request):
        if not self.is_admin(request):
            return Response(
                {'error': 'Only superuser can create skills.'},
                status=status.HTTP_403_FORBIDDEN
            )

        serializer = SkillSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class SkillDetailAPIView(AdminAPIView):

    def get_object(self, pk):
        try:
            return Skill.objects.get(pk=pk)
        except Skill.DoesNotExist:
            return None

    def get(self, request, pk):
        skill = self.get_object(pk)

        if not skill:
            return Response(
                {'message': 'Skill not found.'},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = SkillSerializer(skill)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def put(self, request, pk):
        if not self.is_admin(request):
            return Response(
                {'error': 'Only superuser can update skills.'},
                status=status.HTTP_403_FORBIDDEN
            )

        skill = self.get_object(pk)

        if not skill:
            return Response(
                {'message': 'Skill not found.'},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = SkillSerializer(skill, data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def patch(self, request, pk):
        if not self.is_admin(request):
            return Response(
                {'error': 'Only superuser can update skills.'},
                status=status.HTTP_403_FORBIDDEN
            )

        skill = self.get_object(pk)

        if not skill:
            return Response(
                {'message': 'Skill not found.'},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = SkillSerializer(
            skill,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def delete(self, request, pk):
        if not self.is_admin(request):
            return Response(
                {'error': 'Only superuser can delete skills.'},
                status=status.HTTP_403_FORBIDDEN
            )

        skill = self.get_object(pk)

        if not skill:
            return Response(
                {'message': 'Skill not found.'},
                status=status.HTTP_404_NOT_FOUND
            )

        skill.delete()

        return Response(
            {'message': 'Skill deleted successfully.'},
            status=status.HTTP_200_OK
        )


# =========================
# EXPERIENCE API
# =========================

class ExperienceAPIView(AdminAPIView):

    def get(self, request):
        experiences = Experience.objects.all()
        serializer = ExperienceSerializer(experiences, many=True)
        return Response(serializer.data)

    def post(self, request):
        if not self.is_admin(request):
            return Response(
                {'error': 'Only superuser can create experience.'},
                status=status.HTTP_403_FORBIDDEN
            )

        serializer = ExperienceSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class ExperienceDetailAPIView(AdminAPIView):

    def get_object(self, pk):
        try:
            return Experience.objects.get(pk=pk)
        except Experience.DoesNotExist:
            return None

    def get(self, request, pk):
        experience = self.get_object(pk)

        if not experience:
            return Response(
                {'message': 'Experience not found.'},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = ExperienceSerializer(experience)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def put(self, request, pk):
        if not self.is_admin(request):
            return Response(
                {'error': 'Only superuser can update experience.'},
                status=status.HTTP_403_FORBIDDEN
            )

        experience = self.get_object(pk)

        if not experience:
            return Response(
                {'message': 'Experience not found.'},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = ExperienceSerializer(
            experience,
            data=request.data
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def patch(self, request, pk):
        if not self.is_admin(request):
            return Response(
                {'error': 'Only superuser can update experience.'},
                status=status.HTTP_403_FORBIDDEN
            )

        experience = self.get_object(pk)

        if not experience:
            return Response(
                {'message': 'Experience not found.'},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = ExperienceSerializer(
            experience,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def delete(self, request, pk):
        if not self.is_admin(request):
            return Response(
                {'error': 'Only superuser can delete experience.'},
                status=status.HTTP_403_FORBIDDEN
            )

        experience = self.get_object(pk)

        if not experience:
            return Response(
                {'message': 'Experience not found.'},
                status=status.HTTP_404_NOT_FOUND
            )

        experience.delete()

        return Response(
            {'message': 'Experience deleted successfully.'},
            status=status.HTTP_200_OK
        )


# =========================
# EDUCATION API
# =========================

class EducationAPIView(AdminAPIView):

    def get(self, request):
        educations = Education.objects.all()
        serializer = EducationSerializer(educations, many=True)
        return Response(serializer.data)

    def post(self, request):
        if not self.is_admin(request):
            return Response(
                {'error': 'Only superuser can create education.'},
                status=status.HTTP_403_FORBIDDEN
            )

        serializer = EducationSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class EducationDetailAPIView(AdminAPIView):

    def get_object(self, pk):
        try:
            return Education.objects.get(pk=pk)
        except Education.DoesNotExist:
            return None

    def get(self, request, pk):
        education = self.get_object(pk)

        if not education:
            return Response(
                {'message': 'Education not found.'},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = EducationSerializer(education)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def put(self, request, pk):
        if not self.is_admin(request):
            return Response(
                {'error': 'Only superuser can update education.'},
                status=status.HTTP_403_FORBIDDEN
            )

        education = self.get_object(pk)

        if not education:
            return Response(
                {'message': 'Education not found.'},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = EducationSerializer(education, data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def patch(self, request, pk):
        if not self.is_admin(request):
            return Response(
                {'error': 'Only superuser can update education.'},
                status=status.HTTP_403_FORBIDDEN
            )

        education = self.get_object(pk)

        if not education:
            return Response(
                {'message': 'Education not found.'},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = EducationSerializer(
            education,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def delete(self, request, pk):
        if not self.is_admin(request):
            return Response(
                {'error': 'Only superuser can delete education.'},
                status=status.HTTP_403_FORBIDDEN
            )

        education = self.get_object(pk)

        if not education:
            return Response(
                {'message': 'Education not found.'},
                status=status.HTTP_404_NOT_FOUND
            )

        education.delete()

        return Response(
            {'message': 'Education deleted successfully.'},
            status=status.HTTP_200_OK
        )


# =========================
# PROJECT API
# =========================

class ProjectAPIView(AdminAPIView):
    parser_classes = [JSONParser, MultiPartParser, FormParser]

    def get(self, request):
        projects = Project.objects.all()
        serializer = ProjectSerializer(projects, many=True)
        return Response(serializer.data)

    def post(self, request):
        if not self.is_admin(request):
            return Response(
                {'error': 'Only superuser can create projects.'},
                status=status.HTTP_403_FORBIDDEN
            )

        serializer = ProjectSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class ProjectDetailAPIView(AdminAPIView):
    parser_classes = [JSONParser, MultiPartParser, FormParser]

    def get_object(self, pk):
        try:
            return Project.objects.get(pk=pk)
        except Project.DoesNotExist:
            return None

    def get(self, request, pk):
        project = self.get_object(pk)

        if not project:
            return Response(
                {'message': 'Project not found.'},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = ProjectSerializer(project)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def put(self, request, pk):
        if not self.is_admin(request):
            return Response(
                {'error': 'Only superuser can update projects.'},
                status=status.HTTP_403_FORBIDDEN
            )

        project = self.get_object(pk)

        if not project:
            return Response(
                {'message': 'Project not found.'},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = ProjectSerializer(project, data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def patch(self, request, pk):
        if not self.is_admin(request):
            return Response(
                {'error': 'Only superuser can update projects.'},
                status=status.HTTP_403_FORBIDDEN
            )

        project = self.get_object(pk)

        if not project:
            return Response(
                {'message': 'Project not found.'},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = ProjectSerializer(
            project,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def delete(self, request, pk):
        if not self.is_admin(request):
            return Response(
                {'error': 'Only superuser can delete projects.'},
                status=status.HTTP_403_FORBIDDEN
            )

        project = self.get_object(pk)

        if not project:
            return Response(
                {'message': 'Project not found.'},
                status=status.HTTP_404_NOT_FOUND
            )

        project.delete()

        return Response(
            {'message': 'Project deleted successfully.'},
            status=status.HTTP_200_OK
        )
