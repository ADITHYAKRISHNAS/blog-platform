from rest_framework import permissions


class IsAuthorOrAdmin(permissions.BasePermission):
    """
    Allows read access to anyone.
    Allows write access only to the post's author, or to an admin.
    """

    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return request.user.is_authenticated

    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True

        if request.user.profile.role == 'admin':
            return True

        return obj.author == request.user