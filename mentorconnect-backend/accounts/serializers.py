
from django.contrib.auth.password_validation import validate_password
from django.db import transaction
from rest_framework import serializers
from rest_framework.validators import UniqueValidator

from .models import (
    User,
    CommonProfile,
    StudentProfile,
    MentorProfile,
    ExpertProfile,
    Skill,
    Interest,
    UserSkill,
    UserInterest
)


class RegisterSerializer(serializers.ModelSerializer):

    confirm_password = serializers.CharField(
        write_only=True,
        required=True
    )

    # Student fields
    institution = serializers.CharField(required=False, allow_blank=True)
    programme = serializers.CharField(required=False, allow_blank=True)
    study_level = serializers.CharField(required=False, allow_blank=True)

    # Mentor fields
    profession = serializers.CharField(required=False, allow_blank=True)
    organisation = serializers.CharField(required=False, allow_blank=True)
    years_experience = serializers.IntegerField(required=False, min_value=0)

    # Expert fields
    expertise_area = serializers.CharField(required=False, allow_blank=True)
    specialisation = serializers.CharField(required=False, allow_blank=True)

    # Skills and interests fields
    current_skills = serializers.ListField(
        child=serializers.CharField(),
        required=False,
        default=list
    )

    skills_to_develop = serializers.ListField(
        child=serializers.CharField(),
        required=False,
        default=list
    )

    interests = serializers.ListField(
        child=serializers.CharField(),
        required=False,
        default=list
    )

    skills_offered = serializers.ListField(
        child=serializers.CharField(),
        required=False,
        default=list
    )
    class Meta:
        model = User

        fields = [
            'username',
            'first_name',
            'last_name',
            'email',
            'role',
            'password',
            'confirm_password',

            'institution',
            'programme',
            'study_level',

            'profession',
            'organisation',
            'years_experience',

            'expertise_area',
            'specialisation',

            'current_skills',
            'skills_to_develop',
            'interests',
            'skills_offered'
        ]

        extra_kwargs = {
            'password': {
                'write_only': True,
                'required': True
            }
        }

    def validate(self, attrs):

        if attrs['password'] != attrs['confirm_password']:
            raise serializers.ValidationError({
                'confirm_password': 'Passwords do not match.'
            })

        validate_password(attrs['password'])

        role = attrs.get('role', User.Role.STUDENT)

        required_fields = {
            User.Role.STUDENT: [
                'institution',
                'programme',
                'study_level'
            ],

            User.Role.MENTOR: [
                'profession',
                'organisation',
                'years_experience'
            ],

            User.Role.EXPERT: [
                'expertise_area',
                'specialisation',
                'years_experience'
            ]
        }

        for field in required_fields[role]:
            if attrs.get(field) in (None, ''):
                raise serializers.ValidationError({
                    field: 'This field is required.'
                })

        return attrs

    @transaction.atomic
    def create(self, validated_data):

        validated_data.pop('confirm_password')

        # Extract profile information
        institution = validated_data.pop('institution', '')
        programme = validated_data.pop('programme', '')
        study_level = validated_data.pop('study_level', '')

        profession = validated_data.pop('profession', '')
        organisation = validated_data.pop('organisation', '')
        years_experience = validated_data.pop('years_experience', 0)

        expertise_area = validated_data.pop('expertise_area', '')
        specialisation = validated_data.pop('specialisation', '')

        # Extract skills and interests information
        current_skills = validated_data.pop('current_skills', [])
        skills_to_develop = validated_data.pop('skills_to_develop', [])
        interests = validated_data.pop('interests', [])
        skills_offered = validated_data.pop('skills_offered', [])

        # Create the main user account
        user = User.objects.create_user(**validated_data)

        # create shared profile
        CommonProfile.objects.create(user=user)

        # Create the appropriate role-specific profile
        if user.role == User.Role.STUDENT:

            StudentProfile.objects.create(
                user=user,
                institution=institution,
                programme=programme,
                study_level=study_level
            )

        elif user.role == User.Role.MENTOR:

            MentorProfile.objects.create(
                user=user,
                profession=profession,
                organisation=organisation,
                years_experience=years_experience
            )

        elif user.role == User.Role.EXPERT:

            ExpertProfile.objects.create(
                user=user,
                expertise_area=expertise_area,
                specialisation=specialisation,
                years_experience=years_experience
            )
        # Save current skills
        for skill_name in current_skills:
            skill_name = skill_name.strip()

            if skill_name:
                skill, _ = Skill.objects.get_or_create(name=skill_name)

                UserSkill.objects.get_or_create(
                    user=user,
                    skill=skill,
                    skill_type=UserSkill.SkillType.CURRENT
                )


        # Save skills to develop
        for skill_name in skills_to_develop:
            skill_name = skill_name.strip()

            if skill_name:
                skill, _ = Skill.objects.get_or_create(name=skill_name)

                UserSkill.objects.get_or_create(
                    user=user,
                    skill=skill,
                    skill_type=UserSkill.SkillType.TO_DEVELOP
                )


        # Save skills offered
        for skill_name in skills_offered:
            skill_name = skill_name.strip()

            if skill_name:
                skill, _ = Skill.objects.get_or_create(name=skill_name)

                UserSkill.objects.get_or_create(
                    user=user,
                    skill=skill,
                    skill_type=UserSkill.SkillType.OFFERED
                )

        # Save interests
        for interest_name in interests:
            interest_name = interest_name.strip()

            if interest_name:
                interest, _ = Interest.objects.get_or_create(name=interest_name)

                UserInterest.objects.get_or_create(
                    user=user,
                    interest=interest
                )
        return user


from django.contrib.auth import authenticate
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework_simplejwt.exceptions import AuthenticationFailed


class EmailTokenObtainPairSerializer(TokenObtainPairSerializer):
    username_field = 'email'

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields.pop('username', None)

    def validate(self, attrs):

        email = attrs.get('email')
        password = attrs.get('password')

        # Find the user using their email address
        user = User.objects.filter(email__iexact=email).first()

        if user is None:
            raise AuthenticationFailed(
                'Invalid email or password.'
            )

        # Authenticate the account using its username internally
        authenticated_user = authenticate(
            request=self.context.get('request'),
            username=user.username,
            password=password
        )

        if authenticated_user is None:
            raise AuthenticationFailed(
                'Invalid email or password.'
            )

        # Generate JWT tokens
        refresh = self.get_token(authenticated_user)

        return {
            'refresh': str(refresh),
            'access': str(refresh.access_token),
            'role': authenticated_user.role,
            'is_staff': authenticated_user.is_staff
        }

class ProfileUpdateSerializer(serializers.ModelSerializer):

    # Common profile fields
    location = serializers.CharField(
        required=False,
        allow_blank=True
    )

    about = serializers.CharField(
        required=False,
        allow_blank=True
    )

    # Student fields
    institution = serializers.CharField(
        required=False,
        allow_blank=True
    )

    programme = serializers.CharField(
        required=False,
        allow_blank=True
    )

    study_level = serializers.CharField(
        required=False,
        allow_blank=True
    )

    # Mentor fields
    profession = serializers.CharField(
        required=False,
        allow_blank=True
    )

    organisation = serializers.CharField(
        required=False,
        allow_blank=True
    )

    years_experience = serializers.IntegerField(
        required=False,
        min_value=0
    )

    areas_of_expertise = serializers.CharField(
    required=False,
    allow_blank=True
    )

    # Expert fields
    expertise_area = serializers.CharField(
        required=False,
        allow_blank=True
    )

    specialisation = serializers.CharField(
        required=False,
        allow_blank=True
    )

    # Skills and interests
    current_skills = serializers.ListField(
        child=serializers.CharField(),
        required=False
    )

    skills_to_develop = serializers.ListField(
        child=serializers.CharField(),
        required=False
    )

    interests = serializers.ListField(
        child=serializers.CharField(),
        required=False
    )

    skills_offered = serializers.ListField(
        child=serializers.CharField(),
        required=False
    )

    class Meta:
        model = User

        fields = [
            'first_name',
            'last_name',

            'location',
            'about',

            'institution',
            'programme',
            'study_level',

            'profession',
            'organisation',
            'years_experience',
            'areas_of_expertise',

            'expertise_area',
            'specialisation',

            'current_skills',
            'skills_to_develop',
            'interests',
            'skills_offered'
        ]

    @transaction.atomic
    def update(self, instance, validated_data):

        # Update basic user information
        instance.first_name = validated_data.get(
            'first_name', instance.first_name
        )

        instance.last_name = validated_data.get(
            'last_name', instance.last_name
        )

        instance.save()

        # Update common profile information
        common_profile, _ = CommonProfile.objects.get_or_create(
            user=instance
        )

        common_fields = ['location', 'about']

        for field in common_fields:
            if field in validated_data:
                setattr(
                    common_profile,
                    field,
                    validated_data.pop(field)
                )

        common_profile.save()

        # Update student profile
        if instance.role == User.Role.STUDENT:

            student_profile, _ = StudentProfile.objects.get_or_create(
                user=instance
            )

            fields = [
                'institution',
                'programme',
                'study_level'
            ]

            for field in fields:
                if field in validated_data:
                    setattr(
                        student_profile,
                        field,
                        validated_data.pop(field)
                    )

            student_profile.save()

        # Update mentor profile
        elif instance.role == User.Role.MENTOR:

            mentor_profile, _ = MentorProfile.objects.get_or_create(
                user=instance
            )

            fields = [
                'profession',
                'organisation',
                'years_experience',
                'areas_of_expertise'
            ]

            for field in fields:
                if field in validated_data:
                    setattr(
                        mentor_profile,
                        field,
                        validated_data.pop(field)
                    )

            mentor_profile.save()

        # Update expert profile
        elif instance.role == User.Role.EXPERT:

            expert_profile, _ = ExpertProfile.objects.get_or_create(
                user=instance
            )

            fields = [
                'expertise_area',
                'specialisation',
                'years_experience'
            ]

            for field in fields:
                if field in validated_data:
                    setattr(
                        expert_profile,
                        field,
                        validated_data.pop(field)
                    )

            expert_profile.save()

        # Update skills
        skill_categories = {
            'current_skills': UserSkill.SkillType.CURRENT,
            'skills_to_develop': UserSkill.SkillType.TO_DEVELOP,
            'skills_offered': UserSkill.SkillType.OFFERED
        }

        for field, skill_type in skill_categories.items():

            if field in validated_data:

                skill_names = validated_data.pop(field)

                UserSkill.objects.filter(
                    user=instance,
                    skill_type=skill_type
                ).delete()

                for skill_name in skill_names:

                    skill_name = skill_name.strip()

                    if skill_name:
                        skill, _ = Skill.objects.get_or_create(
                            name=skill_name
                        )

                        UserSkill.objects.get_or_create(
                            user=instance,
                            skill=skill,
                            skill_type=skill_type
                        )

        # Update interests
        if 'interests' in validated_data:

            interest_names = validated_data.pop('interests')

            UserInterest.objects.filter(
                user=instance
            ).delete()

            for interest_name in interest_names:

                interest_name = interest_name.strip()

                if interest_name:
                    interest, _ = Interest.objects.get_or_create(
                        name=interest_name
                    )

                    UserInterest.objects.get_or_create(
                        user=instance,
                        interest=interest
                    )

        return instance