
from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):

    class Role(models.TextChoices):
        STUDENT = 'STUDENT', 'Student'
        MENTOR = 'MENTOR', 'Mentor'
        EXPERT = 'EXPERT', 'Expert'

    email = models.EmailField(unique=True)

    role = models.CharField(
        max_length=10,
        choices=Role.choices,
        default=Role.STUDENT
    )

    date_created = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.username} - {self.get_role_display()}"
class Skill(models.Model):

    name = models.CharField(
        max_length=100,
        unique=True
    )

    def __str__(self):
        return self.name

class Interest(models.Model):

    name = models.CharField(
        max_length=100,
        unique=True
    )

    def __str__(self):
        return self.name

class UserSkill(models.Model):

    class SkillType(models.TextChoices):
        CURRENT = 'CURRENT', 'Current Skill'
        TO_DEVELOP = 'TO_DEVELOP', 'Skill to Develop'
        OFFERED = 'OFFERED', 'Skill Offered'

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='user_skills'
    )

    skill = models.ForeignKey(
        Skill,
        on_delete=models.CASCADE,
        related_name='user_skills'
    )

    skill_type = models.CharField(
        max_length=20,
        choices=SkillType.choices
    )

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['user', 'skill', 'skill_type'],
                name='unique_user_skill_type'
            )
        ]

    def __str__(self):
        return f"{self.user.username} - {self.skill.name} ({self.get_skill_type_display()})"

class UserInterest(models.Model):

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='user_interests'
    )

    interest = models.ForeignKey(
        Interest,
        on_delete=models.CASCADE,
        related_name='user_interests'
    )

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['user', 'interest'],
                name='unique_user_interest'
            )
        ]

    def __str__(self):
        return f"{self.user.username} - {self.interest.name}"

class CommonProfile(models.Model):

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='common_profile'
    )

    location = models.CharField(
        max_length=150,
        blank=True
    )

    about = models.TextField(
        blank=True
    )

    def __str__(self):
        return f"{self.user.username} - Common Profile"
class StudentProfile(models.Model):

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='student_profile'
    )

    institution = models.CharField(max_length=150)

    programme = models.CharField(max_length=150)

    study_level = models.CharField(max_length=30)

    def __str__(self):
        return f"{self.user.username} - Student Profile"


class MentorProfile(models.Model):

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='mentor_profile'
    )

    profession = models.CharField(max_length=150)

    organisation = models.CharField(max_length=150)

    years_experience = models.PositiveIntegerField()

    areas_of_expertise = models.TextField(blank=True)

    def __str__(self):
        return f"{self.user.username} - Mentor Profile"


class ExpertProfile(models.Model):

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='expert_profile'
    )

    expertise_area = models.CharField(max_length=150)

    specialisation = models.CharField(max_length=200)

    years_experience = models.PositiveIntegerField(default=0)

    def __str__(self):
        return f"{self.user.username} - Expert Profile"
