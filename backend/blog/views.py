from django.shortcuts import get_object_or_404
from django.db.models import F
from django.utils import timezone

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticatedOrReadOnly

from .models import Category, Tag, Post, PostLike, Comment
from .serializers import (
    CategorySerializer,
    TagSerializer,
    PostSerializer,
    PostLikeSerializer,
    CommentSerializer
)

from django_filters.rest_framework import DjangoFilterBackend

from rest_framework.filters import SearchFilter, OrderingFilter
from rest_framework.pagination import PageNumberPagination



class AdminAPIView(APIView):
    permission_classes = [IsAuthenticatedOrReadOnly]

    def is_admin(self, request):
        return (
            request.user.is_authenticated
            and request.user.is_superuser
        )


class CategoryAPIView(AdminAPIView):

    def get(self, request):
        categories = Category.objects.all()
        serializer = CategorySerializer(categories, many=True)
        return Response(serializer.data)

    def post(self, request):
        if not self.is_admin(request):
            return Response(
                {'error': 'Admin permission required'},
                status=status.HTTP_403_FORBIDDEN
            )

        serializer = CategorySerializer(data=request.data)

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


class CategoryDetailAPIView(AdminAPIView):

    def get(self, request, pk):
        category = get_object_or_404(Category, pk=pk)
        serializer = CategorySerializer(category)
        return Response(serializer.data)

    def put(self, request, pk):
        if not self.is_admin(request):
            return Response(
                {'error': 'Admin permission required'},
                status=status.HTTP_403_FORBIDDEN
            )

        category = get_object_or_404(Category, pk=pk)
        serializer = CategorySerializer(category, data=request.data)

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
                {'error': 'Admin permission required'},
                status=status.HTTP_403_FORBIDDEN
            )

        category = get_object_or_404(Category, pk=pk)
        serializer = CategorySerializer(
            category,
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
                {'error': 'Admin permission required'},
                status=status.HTTP_403_FORBIDDEN
            )

        category = get_object_or_404(Category, pk=pk)
        category.delete()

        return Response(
            {'message': 'Category deleted successfully'},
            status=status.HTTP_200_OK
        )



class TagAPIView(AdminAPIView):

    def get(self, request):
        tags = Tag.objects.all()
        serializer = TagSerializer(tags, many=True)
        return Response(serializer.data)

    def post(self, request):
        if not self.is_admin(request):
            return Response(
                {'error': 'Admin permission required'},
                status=status.HTTP_403_FORBIDDEN
            )

        serializer = TagSerializer(data=request.data)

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


class TagDetailAPIView(AdminAPIView):

    def get(self, request, pk):
        tag = get_object_or_404(Tag, pk=pk)
        serializer = TagSerializer(tag)
        return Response(serializer.data)

    def put(self, request, pk):
        if not self.is_admin(request):
            return Response(
                {'error': 'Admin permission required'},
                status=status.HTTP_403_FORBIDDEN
            )

        tag = get_object_or_404(Tag, pk=pk)
        serializer = TagSerializer(tag, data=request.data)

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
                {'error': 'Admin permission required'},
                status=status.HTTP_403_FORBIDDEN
            )

        tag = get_object_or_404(Tag, pk=pk)
        serializer = TagSerializer(
            tag,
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
                {'error': 'Admin permission required'},
                status=status.HTTP_403_FORBIDDEN
            )

        tag = get_object_or_404(Tag, pk=pk)
        tag.delete()

        return Response(
            {'message': 'Tag deleted successfully'},
            status=status.HTTP_200_OK
        )




class PostAPIView(AdminAPIView):
    filter_backends = [
        DjangoFilterBackend,
        SearchFilter,
        OrderingFilter
    ]

    filterset_fields = ['category', 'status']
    search_fields = ['title', 'excerpt', 'content']
    ordering_fields = ['published_at', 'created_at', 'title']
    ordering = ['-published_at']

    pagination_class = PageNumberPagination

    def get(self, request):

        # Admin can see all posts, including drafts
        if self.is_admin(request):
            posts = Post.objects.all().order_by('-created_at')

        # Visitors can see published posts only
        else:
            posts = Post.objects.filter(
                status='published'
            ).order_by('-published_at')

        for backend in self.filter_backends:
            posts = backend().filter_queryset(
                request, posts, self
            )

        paginator = self.pagination_class()

        page = paginator.paginate_queryset(
            posts,
            request,
            view=self
        )

        serializer = PostSerializer(
            page,
            many=True
        )

        return paginator.get_paginated_response(
            serializer.data
        )

    def post(self, request):

        if not self.is_admin(request):
            return Response(
                {'error': 'Admin permission required'},
                status=status.HTTP_403_FORBIDDEN
            )

        serializer = PostSerializer(
            data=request.data
        )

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

class PostDetailAPIView(AdminAPIView):

    def get(self, request, pk):
        post = get_object_or_404(Post, pk=pk)

        if post.status != 'published' and not self.is_admin(request):
            return Response(
                {'error': 'Post not found'},
                status=status.HTTP_404_NOT_FOUND
            )

        if post.status == 'published':
            Post.objects.filter(pk=post.pk).update(
                views_count=F('views_count') + 1
            )
            post.refresh_from_db()

        serializer = PostSerializer(post)
        return Response(serializer.data)
        
    def put(self, request, pk):
        if not self.is_admin(request):
            return Response(
                {'error': 'Admin permission required'},
                status=status.HTTP_403_FORBIDDEN
            )

        post = get_object_or_404(Post, pk=pk)
        serializer = PostSerializer(post, data=request.data)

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
                {'error': 'Admin permission required'},
                status=status.HTTP_403_FORBIDDEN
            )

        post = get_object_or_404(Post, pk=pk)
        serializer = PostSerializer(
            post,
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
                {'error': 'Admin permission required'},
                status=status.HTTP_403_FORBIDDEN
            )

        post = get_object_or_404(Post, pk=pk)
        post.delete()

        return Response(
            {'message': 'Post deleted successfully'},
            status=status.HTTP_200_OK
        )




class PostLikeAPIView(APIView):
    permission_classes = []

    def post(self, request, pk):
        post = get_object_or_404(
            Post,
            pk=pk,
            status='published'
        )

        if request.user.is_authenticated:
            like_filter = {
                'post': post,
                'user': request.user
            }
        else:
            visitor_id = request.data.get('visitor_id')

            if not visitor_id:
                return Response(
                    {'error': 'Visitor ID is required'},
                    status=status.HTTP_400_BAD_REQUEST
                )

            like_filter = {
                'post': post,
                'visitor_id': visitor_id,
                'user__isnull': True
            }

        like = PostLike.objects.filter(**like_filter).first()

        if like:
            like.delete()
            liked = False
        else:
            PostLike.objects.create(**{
                key: value
                for key, value in like_filter.items()
                if key != 'user__isnull'
            })
            liked = True

        return Response({
            'liked': liked,
            'likes_count': post.likes.count()
        })




class CommentAPIView(APIView):
    permission_classes = []

    def get(self, request, pk):
        post = get_object_or_404(
            Post,
            pk=pk,
            status='published'
        )

        comments = Comment.objects.filter(
            post=post,
            parent__isnull=True,
            is_approved=True
        ).order_by('-created_at')

        serializer = CommentSerializer(
            comments,
            many=True
        )

        return Response(serializer.data)

    def post(self, request, pk):
        post = get_object_or_404(
            Post,
            pk=pk,
            status='published'
        )

        serializer = CommentSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save(post=post)

            return Response(
                {
                    'message': 'Comment submitted for approval',
                    'comment': serializer.data
                },
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )



class CommentModerationAPIView(AdminAPIView):

    def get(self, request):
        if not self.is_admin(request):
            return Response(
                {'error': 'Admin permission required'},
                status=status.HTTP_403_FORBIDDEN
            )

        comments = Comment.objects.all().order_by('-created_at')
        serializer = CommentSerializer(comments, many=True)

        return Response(serializer.data)

    def patch(self, request, pk):
        if not self.is_admin(request):
            return Response(
                {'error': 'Admin permission required'},
                status=status.HTTP_403_FORBIDDEN
            )

        comment = get_object_or_404(Comment, pk=pk)

        comment.is_approved = request.data.get(
            'is_approved',
            comment.is_approved
        )

        comment.save()

        serializer = CommentSerializer(comment)

        return Response(serializer.data)

    def delete(self, request, pk):
        if not self.is_admin(request):
            return Response(
                {'error': 'Admin permission required'},
                status=status.HTTP_403_FORBIDDEN
            )

        comment = get_object_or_404(Comment, pk=pk)
        comment.delete()

        return Response({
            'message': 'Comment deleted successfully'
        })