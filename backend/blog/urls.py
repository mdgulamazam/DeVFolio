from django.urls import path

from .views import (
    CategoryAPIView,
    CategoryDetailAPIView,
    TagAPIView,
    TagDetailAPIView,
    PostAPIView,
    PostDetailAPIView,
    PostLikeAPIView,
    CommentAPIView,
    CommentModerationAPIView,
)

urlpatterns = [
    # Category
    path('categories/', CategoryAPIView.as_view(), name='categories'),
    path('categories/<int:pk>/', CategoryDetailAPIView.as_view(), name='category-detail'),

    # Tags
    path('tags/', TagAPIView.as_view(), name='tags'),
    path('tags/<int:pk>/', TagDetailAPIView.as_view(), name='tag-detail'),

    # Posts
    path('posts/', PostAPIView.as_view(), name='posts'),
    path('posts/<int:pk>/', PostDetailAPIView.as_view(), name='post-detail'),

    # Likes
    path('posts/<int:pk>/like/', PostLikeAPIView.as_view(), name='post-like'),

    # Comments
    path('posts/<int:pk>/comments/', CommentAPIView.as_view(), name='post-comments'),
    path('comments/moderation/', CommentModerationAPIView.as_view(), name='comment-moderation'),
    path('comments/<int:pk>/moderate/', CommentModerationAPIView.as_view(), name='comment-moderate'),
]