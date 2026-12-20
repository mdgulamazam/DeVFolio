
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny, IsAuthenticated

from .models import ContactMessage
from .serializers import ContactMessageSerializer


class ContactMessageAPIView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = ContactMessageSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    'message': 'Your message has been sent successfully.',
                    'data': serializer.data
                },
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class ContactMessageListAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        if not request.user.is_superuser:
            return Response(
                {'error': 'Admin permission required.'},
                status=status.HTTP_403_FORBIDDEN
            )

        messages = ContactMessage.objects.all().order_by('-created_at')
        serializer = ContactMessageSerializer(messages, many=True)

        return Response(serializer.data, status=status.HTTP_200_OK)




class ContactMessageDetailAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get_admin_message(self, request, pk):
        if not request.user.is_superuser:
            return None, Response(
                {'error': 'Admin permission required.'},
                status=status.HTTP_403_FORBIDDEN
            )

        try:
            message = ContactMessage.objects.get(pk=pk)
            return message, None
        except ContactMessage.DoesNotExist:
            return None, Response(
                {'error': 'Message not found.'},
                status=status.HTTP_404_NOT_FOUND
            )

    def patch(self, request, pk):
        message, error_response = self.get_admin_message(request, pk)

        if error_response:
            return error_response

        is_read = request.data.get('is_read')

        if not isinstance(is_read, bool):
            return Response(
                {'error': 'is_read must be true or false.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        message.is_read = is_read
        message.save(update_fields=['is_read'])

        serializer = ContactMessageSerializer(message)

        return Response(
            {
                'message': 'Message status updated successfully.',
                'data': serializer.data
            },
            status=status.HTTP_200_OK
        )

    def delete(self, request, pk):
        message, error_response = self.get_admin_message(request, pk)

        if error_response:
            return error_response

        message.delete()

        return Response(
            {'message': 'Contact message deleted successfully.'},
            status=status.HTTP_200_OK
        )
