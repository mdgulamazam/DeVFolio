from django.shortcuts import render

# Create your views here.

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated

from portfolio.models import Project, Skill, Experience, Education
from blog.models import Post, Comment
from contact.models import ContactMessage


class DashboardAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):

        # Only Superuser can access dashboard
        if not request.user.is_superuser:
            return Response(
                {'error': 'Admin permission required.'},
                status=status.HTTP_403_FORBIDDEN
            )

        # Portfolio Statistics
        total_projects = Project.objects.count()
        total_skills = Skill.objects.count()
        total_experiences = Experience.objects.count()
        total_educations = Education.objects.count()

        # Blog Statistics
        total_posts = Post.objects.count()
        published_posts = Post.objects.filter(status='published').count()
        draft_posts = Post.objects.filter(status='draft').count()

        # Comment Statistics
        total_comments = Comment.objects.count()
        pending_comments = Comment.objects.filter(is_approved=False).count()
        approved_comments = Comment.objects.filter(is_approved=True).count()

        # Contact Statistics
        total_messages = ContactMessage.objects.count()
        unread_messages = ContactMessage.objects.filter(is_read=False).count()
        read_messages = ContactMessage.objects.filter(is_read=True).count()

        dashboard_data = {
            'portfolio': {
                'total_projects': total_projects,
                'total_skills': total_skills,
                'total_experiences': total_experiences,
                'total_educations': total_educations,
            },
            'blog': {
                'total_posts': total_posts,
                'published_posts': published_posts,
                'draft_posts': draft_posts,
            },
            'comments': {
                'total_comments': total_comments,
                'pending_comments': pending_comments,
                'approved_comments': approved_comments,
            },
            'contact': {
                'total_messages': total_messages,
                'unread_messages': unread_messages,
                'read_messages': read_messages,
            }
        }

        return Response(
            dashboard_data,
            status=status.HTTP_200_OK
        )
