from rest_framework import viewsets, permissions
from .models import Category, Post
from .serializers import CategorySerializer, PostSerializer
from .permissions import IsAuthorOrAdmin


class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer


class PostViewSet(viewsets.ModelViewSet):
    serializer_class = PostSerializer
    permission_classes = [IsAuthorOrAdmin]

    def get_queryset(self):
        user = self.request.user
        if user.is_authenticated and hasattr(user, 'profile') and user.profile.role in ('author', 'admin'):
            if self.request.query_params.get('mine') == 'true':
                return Post.objects.filter(author=user)
            if user.profile.role == 'admin':
                return Post.objects.all()
        return Post.objects.filter(status='published')

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)