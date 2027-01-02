
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework_simplejwt.views import TokenObtainPairView

from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated

from .serializers import (
    RegisterSerializer,
    EmailTokenObtainPairSerializer,
    ProfileUpdateSerializer
)

from .models import UserSkill, UserInterest

class RegisterView(generics.CreateAPIView):

    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)

        serializer.is_valid(raise_exception=True)

        user = serializer.save()

        return Response(
            {
                'message': 'Account created successfully.',
                'user': {
                    'id': user.id,
                    'username': user.username,
                    'first_name': user.first_name,
                    'last_name': user.last_name,
                    'email': user.email,
                    'role': user.role,
                }
            },
            status=status.HTTP_201_CREATED
        )

class EmailLoginView(TokenObtainPairView):

    serializer_class = EmailTokenObtainPairSerializer



class CurrentUserView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        user = request.user

        response_data = {
            'id': user.id,
            'username': user.username,
            'first_name': user.first_name,
            'last_name': user.last_name,
            'email': user.email,
            'role': user.role,
            'is_staff': user.is_staff,
            'date_created': user.date_created
        }

        # Skills and interests information

        response_data['current_skills'] = list(
            UserSkill.objects.filter(
                user=user,
                skill_type=UserSkill.SkillType.CURRENT
            ).values_list('skill__name', flat=True)
        )

        response_data['skills_to_develop'] = list(
            UserSkill.objects.filter(
                user=user,
                skill_type=UserSkill.SkillType.TO_DEVELOP
            ).values_list('skill__name', flat=True)
        )

        response_data['skills_offered'] = list(
            UserSkill.objects.filter(
                user=user,
                skill_type=UserSkill.SkillType.OFFERED
            ).values_list('skill__name', flat=True)
        )

        response_data['interests'] = list(
            UserInterest.objects.filter(
                user=user
            ).values_list('interest__name', flat=True)
        )
        # Shared profile information
        common_profile = getattr(user, 'common_profile', None)

        if common_profile:
            response_data['common_profile'] = {
                'location': common_profile.location,
                'about': common_profile.about
            }
        else:
            response_data['common_profile'] = None

        # Student profile
        if user.role == 'STUDENT':

            profile = getattr(user, 'student_profile', None)

            if profile:
                response_data['student_profile'] = {
                    'institution': profile.institution,
                    'programme': profile.programme,
                    'study_level': profile.study_level
                }

        # Mentor profile
        elif user.role == 'MENTOR':

            profile = getattr(user, 'mentor_profile', None)

            if profile:
                response_data['mentor_profile'] = {
                    'profession': profile.profession,
                    'organisation': profile.organisation,
                    'years_experience': profile.years_experience,
                    'areas_of_expertise': profile.areas_of_expertise
                }

        # Expert profile
        elif user.role == 'EXPERT':

            profile = getattr(user, 'expert_profile', None)

            if profile:
                response_data['expert_profile'] = {
                    'expertise_area': profile.expertise_area,
                    'specialisation': profile.specialisation,
                    'years_experience': profile.years_experience
                }

        return Response(response_data)

class ProfileUpdateView(APIView):

    permission_classes = [IsAuthenticated]

    def patch(self, request):

        serializer = ProfileUpdateSerializer(
            request.user,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()

            return Response({
                'message': 'Profile updated successfully.'
            }, status=status.HTTP_200_OK)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )