from rest_framework import serializers
from .models import Projet, Utilisateur
from django.contrib.auth.models import User

class ProjetSerializer(serializers.ModelSerializer):
    client_nom = serializers.CharField(source='client.nom', read_only=True)
    client_prenom = serializers.CharField(source='client.prenom', read_only=True)
    freelancer_nom = serializers.CharField(source='freelancer.nom', read_only=True)
    freelancer_prenom = serializers.CharField(source='freelancer.prenom', read_only=True)
    
    class Meta:
        model = Projet
        fields = [
            'id', 'titre', 'description', 'budget', 'date_limite', 
            'statut', 'date_creation', 'client_nom', 'client_prenom',
            'freelancer_nom', 'freelancer_prenom'
        ]

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = Utilisateur  # Utilisez votre modèle personnalisé
        fields = [
            'id', 'email', 'nom', 'prenom', 'type_utilisateur', 
            'competence', 'tarif_horaire', 'portfolio', 'disponibilite',
            'entreprise', 'secteur_activite', 'date_inscription'
        ]
        read_only_fields = ['date_inscription']

class ProjetSerializer(serializers.ModelSerializer):
    class Meta:
        model = Projet
        fields = ['id', 'titre', 'description', 'budget', 'date_limite']

