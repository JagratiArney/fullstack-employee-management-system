from rest_framework.permissions import BasePermission, SAFE_METHODS

class IsAdminOrReadOnly(BasePermission):
    def has_permission(self, request, view):
        # Read-only (GET, HEAD, OPTIONS) → allowed to all logged-in users
        if request.method in SAFE_METHODS:
            return request.user and request.user.is_authenticated

        # Write access → only admin
        return request.user and request.user.is_superuser
