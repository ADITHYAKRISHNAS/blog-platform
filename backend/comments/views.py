from rest_framework import viewsets, permissions
from .models import Comment
from .serializers import CommentSerializer
from rest_framework.decorators import action
from rest_framework.response import Response


class CommentViewSet(viewsets.ModelViewSet):
    serializer_class = CommentSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        user = self.request.user
        post_id = self.request.query_params.get('post')
        queryset = Comment.objects.all()

        if post_id:
            queryset = queryset.filter(post_id=post_id)

        if user.is_authenticated and hasattr(user, 'profile') and user.profile.role == 'admin':
            return queryset

        return queryset.filter(is_approved=True)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
        
    @action(detail=True, methods=['patch'], permission_classes=[permissions.IsAuthenticated])
    def approve(self, request, pk=None):
        comment = self.get_object()
        if not (hasattr(request.user, 'profile') and request.user.profile.role == 'admin'):
            return Response({'error': 'Only admins can approve comments'}, status=403)
        comment.is_approved = True
        comment.save()
        return Response(self.serializer_class(comment).data)