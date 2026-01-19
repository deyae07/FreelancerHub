from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import Utilisateur, Projet, Postulation, Evaluation

class CustomUserAdmin(UserAdmin):
    model = Utilisateur
    list_display = ('email', 'nom', 'prenom', 'type_utilisateur', 'is_active', 'is_staff')
    list_filter = ('type_utilisateur', 'is_active', 'is_staff')
    fieldsets = (
        (None, {'fields': ('email', 'password')}),
        ('Informations personnelles', {'fields': ('nom', 'prenom', 'type_utilisateur')}),
        ('Permissions', {'fields': ('is_active', 'is_staff', 'is_superuser', 'groups', 'user_permissions')}),
        ('Dates importantes', {'fields': ('last_login', 'date_inscription')}),
    )
    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('email', 'nom', 'prenom', 'type_utilisateur', 'password1', 'password2', 'is_active', 'is_staff')}
        ),
    )
    search_fields = ('email', 'nom', 'prenom')
    ordering = ('email',)
    
    # Champs spécifiques conditionnels
    def get_fieldsets(self, request, obj=None):
        fieldsets = super().get_fieldsets(request, obj)
        if obj:  # Pour l'édition, pas pour l'ajout
            if obj.type_utilisateur == Utilisateur.FREELANCER:
                fieldsets = fieldsets + (
                    ('Informations Freelancer', {
                        'fields': ('competence', 'tarif_horaire', 'portfolio', 'disponibilite'),
                    }),
                )
            elif obj.type_utilisateur == Utilisateur.CLIENT:
                fieldsets = fieldsets + (
                    ('Informations Client', {
                        'fields': ('entreprise', 'secteur_activite', 'budget'),
                    }),
                )
        return fieldsets

class ProjetAdmin(admin.ModelAdmin):
    list_display = ('titre', 'client', 'freelancer', 'budget', 'statut', 'date_creation')
    list_filter = ('statut', 'date_creation')
    search_fields = ('titre', 'description', 'client__email', 'freelancer__email')
    raw_id_fields = ('client', 'freelancer')
    
    def get_queryset(self, request):
        qs = super().get_queryset(request)
        if request.user.is_superuser:
            return qs
        return qs.filter(client=request.user)

class PostulationAdmin(admin.ModelAdmin):
    list_display = ('freelancer', 'projet', 'date_postulation')
    list_filter = ('date_postulation',)
    search_fields = ('freelancer__email', 'projet__titre')
    raw_id_fields = ('freelancer', 'projet')

class EvaluationAdmin(admin.ModelAdmin):
    list_display = ('projet', 'client', 'freelancer', 'note', 'date')
    list_filter = ('note', 'date')
    search_fields = ('projet__titre', 'client__email', 'freelancer__email')
    raw_id_fields = ('projet', 'client', 'freelancer')

admin.site.register(Utilisateur, CustomUserAdmin)
admin.site.register(Projet, ProjetAdmin)
admin.site.register(Postulation, PostulationAdmin)
admin.site.register(Evaluation, EvaluationAdmin)