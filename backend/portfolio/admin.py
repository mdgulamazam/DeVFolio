
# Register your models here.

from django.contrib import admin
from .models import Profile, Skill, Experience, Education, Project


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ('full_name', 'email', 'headline')
    search_fields = ('full_name', 'email')


@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'proficiency', 'display_order')
    list_filter = ('category',)
    search_fields = ('name',)
    ordering = ('display_order',)


@admin.register(Experience)
class ExperienceAdmin(admin.ModelAdmin):
    list_display = ('position', 'company', 'start_date', 'end_date')
    search_fields = ('company', 'position')
    list_filter = ('is_current',)


@admin.register(Education)
class EducationAdmin(admin.ModelAdmin):
    list_display = ('degree', 'institution', 'start_date', 'end_date')
    search_fields = ('degree', 'institution')


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('title', 'is_featured', 'display_order', 'created_at')
    list_filter = ('is_featured',)
    search_fields = ('title', 'description')
    ordering = ('display_order',)
    prepopulated_fields = {'slug': ('title',)}
