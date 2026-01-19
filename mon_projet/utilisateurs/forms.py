from django import forms
from django.contrib.auth.forms import AuthenticationForm
from django.core.exceptions import ValidationError
from .models import Utilisateur, Projet, Evaluation
import datetime


class FreelancerRegisterForm(forms.ModelForm):
    password = forms.CharField(label="Mot de passe", widget=forms.PasswordInput)
    password2 = forms.CharField(label="Confirmer le mot de passe", widget=forms.PasswordInput)

    class Meta:
        model = Utilisateur
        fields = ['email', 'nom', 'prenom', 'competence', 'tarif_horaire', 'portfolio']
        widgets = {
            'competence': forms.Textarea(attrs={'rows': 4}),
        }

    def clean_password2(self):
        password1 = self.cleaned_data.get("password")
        password2 = self.cleaned_data.get("password2")
        if password1 and password2 and password1 != password2:
            raise ValidationError("Les mots de passe ne correspondent pas.")
        return password2

    def clean_email(self):
        email = self.cleaned_data.get('email')
        if Utilisateur.objects.filter(email=email).exists():
            raise ValidationError("Cette adresse email est déjà utilisée.")
        return email

    def save(self, commit=True):
        user = super().save(commit=False)
        user.type_utilisateur = Utilisateur.FREELANCER
        user.set_password(self.cleaned_data["password"])
        if commit:
            user.save()
        return user


class ClientRegisterForm(forms.ModelForm):
    password = forms.CharField(label="Mot de passe", widget=forms.PasswordInput)
    password2 = forms.CharField(label="Confirmer le mot de passe", widget=forms.PasswordInput)

    class Meta:
        model = Utilisateur
        fields = ['email', 'nom', 'prenom', 'entreprise', 'secteur_activite', 'budget']

    def clean_password2(self):
        password1 = self.cleaned_data.get("password")
        password2 = self.cleaned_data.get("password2")
        if password1 and password2 and password1 != password2:
            raise ValidationError("Les mots de passe ne correspondent pas.")
        return password2

    def clean_email(self):
        email = self.cleaned_data.get('email')
        if Utilisateur.objects.filter(email=email).exists():
            raise ValidationError("Cette adresse email est déjà utilisée.")
        return email

    def save(self, commit=True):
        user = super().save(commit=False)
        user.type_utilisateur = Utilisateur.CLIENT
        user.set_password(self.cleaned_data["password"])
        if commit:
            user.save()
        return user


class LoginForm(AuthenticationForm):
    username = forms.EmailField(label='Email', widget=forms.EmailInput(attrs={'autofocus': True}))
    password = forms.CharField(
        label="Mot de passe",
        strip=False,
        widget=forms.PasswordInput(attrs={'autocomplete': 'current-password'}),
    )

    error_messages = {
        'invalid_login': "Veuillez saisir un email et un mot de passe valides.",
        'inactive': "Ce compte est inactif.",
    }


class ProfileUpdateForm(forms.ModelForm):
    class Meta:
        model = Utilisateur
        fields = ['nom', 'prenom', 'email']

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        if self.instance and self.instance.is_freelancer():
            self.fields['competence'] = forms.CharField(required=False, widget=forms.Textarea(attrs={'rows': 4}))
            self.fields['tarif_horaire'] = forms.DecimalField(required=False)
            self.fields['disponibilite'] = forms.BooleanField(required=False)
            self.fields['portfolio'] = forms.URLField(required=False)
        elif self.instance and self.instance.is_client():
            self.fields['entreprise'] = forms.CharField(required=False)
            self.fields['secteur_activite'] = forms.CharField(required=False)
            self.fields['budget'] = forms.DecimalField(required=False)


class ProjetForm(forms.ModelForm):
    class Meta:
        model = Projet
        fields = ['titre', 'description', 'budget', 'date_limite']


class DisponibiliteForm(forms.ModelForm):
    class Meta:
        model = Utilisateur
        fields = ['disponibilite']
        labels = {
            'disponibilite': "Êtes-vous disponible ?"
        }
        widgets = {
            'disponibilite': forms.RadioSelect(choices=[(True, 'Oui'), (False, 'Non')])
        }


class EvaluationForm(forms.ModelForm):
    class Meta:
        model = Evaluation
        fields = ['note', 'commentaire']
        labels = {
            'note': "Note (1 à 5)",
            'commentaire': "Votre commentaire",
        }




class UtilisateurForm(forms.ModelForm):
    class Meta:
        model = Utilisateur
        fields = ['email', 'nom', 'prenom', 'type_utilisateur', 'is_active']
        labels = {
            'email': 'Adresse email',
            'nom': 'Nom',
            'prenom': 'Prénom',
            'type_utilisateur': 'Type d\'utilisateur',
            'is_active': 'Compte actif',
        }

