
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import (
    User,
    StudentProfile,
    MentorProfile,
    ExpertProfile
)


@admin.register(User)
class CustomUserAdmin(UserAdmin):

    list_display = (
        'username',
        'email',
        'first_name',
        'last_name',
        'role',
        'is_staff',
        'is_active',
    )

    list_filter = (
        'role',
        'is_staff',
        'is_active',
    )

    search_fields = (
        'username',
        'email',
        'first_name',
        'last_name',
    )

    ordering = ('username',)

    fieldsets = UserAdmin.fieldsets + (
        ('MentorConnect Information', {
            'fields': ('role', 'date_created'),
        }),
    )

    readonly_fields = ('date_created',)


@admin.register(StudentProfile)
class StudentProfileAdmin(admin.ModelAdmin):

    list_display = (
        'user',
        'institution',
        'programme',
        'study_level',
    )

    search_fields = (
        'user__username',
        'institution',
        'programme',
    )


@admin.register(MentorProfile)
class MentorProfileAdmin(admin.ModelAdmin):

    list_display = (
        'user',
        'profession',
        'organisation',
        'years_experience',
    )

    search_fields = (
        'user__username',
        'profession',
        'organisation',
    )


@admin.register(ExpertProfile)
class ExpertProfileAdmin(admin.ModelAdmin):

    list_display = (
        'user',
        'expertise_area',
        'specialisation',
    )

    search_fields = (
        'user__username',
        'expertise_area',
        'specialisation',
    )
