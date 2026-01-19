from decimal import Decimal
from django.forms import ValidationError
from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth import login, authenticate, logout
from django.contrib.auth.decorators import login_required
from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from .serializers import ProjetSerializer, UserSerializer  # tu dois le créer ci-dessous
from django.core.serializers.json import DjangoJSONEncoder  # Ajoutez cette ligne
import json
from django.core.exceptions import PermissionDenied
from django.utils.html import strip_tags
from django.core.exceptions import ValidationError
from .models import Evaluation, Utilisateur, Projet, Postulation
from .forms import (
    FreelancerRegisterForm,
    ClientRegisterForm,
    LoginForm,
    ProfileUpdateForm,
    ProjetForm,
    DisponibiliteForm,
    EvaluationForm,
)
from django.views.decorators.csrf import csrf_exempt
from django.conf import settings
from django.views.decorators.csrf import csrf_protect
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from utilisateurs.models import Utilisateur
from django.views.decorators.http import require_POST
from django.core.mail import send_mail
from django.template.loader import render_to_string
@csrf_exempt
def user_login(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            email = data.get('email')
            password = data.get('password')
            user = authenticate(request, username=email, password=password)
            if user is not None:
                login(request, user)
                return JsonResponse({
                    'message': f"Bienvenue, {user.prenom}!",
                    'type_utilisateur': user.type_utilisateur,
                }, status=200)
            else:
                return JsonResponse({'error': 'Identifiants invalides'}, status=400)
        except json.JSONDecodeError:
            return JsonResponse({'error': 'Données JSON invalides'}, status=400)
    return JsonResponse({'error': 'Méthode non autorisée'}, status=405)

@csrf_exempt
def user_logout(request):
    if request.method == 'POST':  # Assurez-vous que la méthode est POST
        logout(request)
        return JsonResponse({'message': 'Déconnexion réussie'}, status=200)
    return JsonResponse({'error': 'Méthode non autorisée'}, status=405)

def profile(request):
    if not request.user.is_authenticated:
        return JsonResponse({'error': 'Utilisateur non authentifié'}, status=401)

    return JsonResponse({
        'email': request.user.email,
        'nom': request.user.nom,
        'prenom': request.user.prenom,
        'type_utilisateur': request.user.type_utilisateur,
    }, status=200)

@csrf_exempt
@login_required
def dashboard(request):
    user = request.user
    try:
        if user.is_freelancer():
            projets = Projet.objects.filter(freelancer=user)
            return JsonResponse({
                'projets': [projet.to_json() for projet in projets],
                'projets_actifs': projets.filter(statut__in=[Projet.STATUS_EN_COURS]).count()
            }, safe=False)
        elif user.is_client():
            projets = Projet.objects.filter(client=user)
            return JsonResponse({
                'projets': [projet.to_json() for projet in projets],
                'projets_actifs': projets.filter(statut__in=[Projet.STATUS_EN_ATTENTE, Projet.STATUS_EN_COURS]).count(),
                'dernier_projet_id': projets.last().id if projets.exists() else None
            }, safe=False)
        return JsonResponse({'error': 'Accès non autorisé'}, status=403)
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)

@csrf_exempt
@login_required
def creer_projet(request):
    user = request.user
    if not user.is_client():
        return JsonResponse({'error': 'Seuls les clients peuvent créer des projets.'}, status=403)

    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            form = ProjetForm(data)
            if form.is_valid():
                projet = form.save(commit=False)
                projet.client = user
                projet.statut = Projet.STATUS_EN_ATTENTE  
                projet.save()
                
                # Mettre à jour le compteur de projets actifs
                user.projets_actifs = Projet.objects.filter(client=user, statut__in=[Projet.STATUS_EN_ATTENTE, Projet.STATUS_EN_COURS]).count()
                user.save()
                
                return JsonResponse({
                    'message': f"Projet '{projet.titre}' créé avec succès!",
                    'projets_actifs': user.projets_actifs  
                }, status=201)
            else:
                return JsonResponse({'errors': form.errors}, status=400)
        except json.JSONDecodeError:
            return JsonResponse({'error': 'Données JSON invalides'}, status=400)
    return JsonResponse({'error': 'Méthode non autorisée'}, status=405)

@csrf_exempt
@login_required
def consulter_projets(request):
    user = request.user
    if user.is_freelancer():
        projets_disponibles = Projet.objects.filter(freelancer__isnull=True, statut=Projet.STATUS_EN_ATTENTE)
        projets_attribues = Projet.objects.filter(freelancer=user)
        return JsonResponse({
            'projets_disponibles': [
                {
                    "id": projet.id,
                    "titre": projet.titre,
                    "description": projet.description,
                    "budget": projet.budget,
                    "statut": projet.statut,
                    "date_limite": projet.date_limite.isoformat() if projet.date_limite else None,
                }
                for projet in projets_disponibles
            ],
            'projets_attribues': [
                {
                    "id": projet.id,
                    "titre": projet.titre,
                    "description": projet.description,
                    "budget": projet.budget,
                    "statut": projet.statut,
                    "date_limite": projet.date_limite.isoformat() if projet.date_limite else None,
                }
                for projet in projets_attribues
            ],
        }, safe=False)
    return JsonResponse({'error': 'Accès non autorisé'}, status=403)

@csrf_exempt
@login_required
def postuler_projet(request, projet_id):
    projet = get_object_or_404(Projet, id=projet_id)

    # Vérifiez que l'utilisateur connecté est un freelancer
    if not request.user.is_freelancer():
        return JsonResponse({'error': 'Seuls les freelancers peuvent postuler à un projet.'}, status=403)

    # Vérifiez que le projet est disponible pour postuler
    if projet.statut != Projet.STATUS_EN_ATTENTE or projet.freelancer:
        return JsonResponse({'error': 'Ce projet n\'est plus disponible pour postuler.'}, status=400)

    # Assignez le freelancer au projet
    projet.freelancer = request.user
    projet.statut = Projet.STATUS_EN_COURS
    projet.save()

    return JsonResponse({'message': f"Vous avez postulé avec succès au projet '{projet.titre}'."}, status=200)


@require_http_methods(["GET"])
@login_required
@csrf_exempt
def mes_projets(request):
    try:
        projets = request.user.projets.all()
        data = [{
            'id': p.id,
            'titre': p.titre,
            'description': p.description,
            'budget': str(p.budget),
            'date_limite': p.date_limite.isoformat() if p.date_limite else None,
            'client_id': request.user.id
        } for p in projets]
        
        return JsonResponse(data, safe=False)
    
    except Exception as e:
        return JsonResponse(
            {'error': str(e)},
            status=500
        )
@api_view(['GET'])

def count_projets_client(request):
    client_id = request.user.id  # suppose que l'utilisateur est connecté
    count = Projet.objects.filter(client_id=client_id).count()
    return Response({"nombre_projets": count})

@require_http_methods(["PUT"])
@login_required
@csrf_exempt
def modifier_projet(request, projet_id):
    try:
        projet = request.user.projets.get(id=projet_id)
        
        # Récupération des données
        data = json.loads(request.body)
        
        # Validation et mise à jour
        projet.titre = data.get('titre', projet.titre)
        projet.description = data.get('description', projet.description)
        projet.budget = data.get('budget', projet.budget)
        projet.date_limite = data.get('date_limite', projet.date_limite)
        
        projet.save()
        
        return JsonResponse({
            'id': projet.id,
            'titre': projet.titre,
            'message': 'Projet mis à jour avec succès'
        })
        
    except request.user.projets.model.DoesNotExist:
        return JsonResponse(
            {'error': 'Projet non trouvé ou non autorisé'},
            status=404
        )
    except Exception as e:
        return JsonResponse(
            {'error': str(e)},
            status=400
        )
        
@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def supprimer_projet(request, projet_id):
    projet = get_object_or_404(Projet, id=projet_id)

    if projet.client != request.user:
        return JsonResponse({'message': 'Accès interdit'}, status=403)

    projet.delete()
    return JsonResponse({'message': 'Projet supprimé avec succès'})

def liste_freelancers(request):
    freelancers = Utilisateur.objects.filter(type_utilisateur='freelancer').values('id', 'nom', 'prenom', 'email')
    return JsonResponse(list(freelancers), safe=False)
@csrf_exempt
@login_required
def freelancers_a_evaluer(request):
    client = request.user

    # 1. Récupérer les projets du client avec freelancer assigné
    projets = Projet.objects.filter(
        client=client,
        freelancer__isnull=False
    ).select_related('freelancer')

    # 2. Exclure les projets déjà évalués
    projets_evalues = Evaluation.objects.filter(
        client=client
    ).values_list('projet_id', flat=True)

    data = []
    for projet in projets:
        if projet.id not in projets_evalues:
            data.append({
                'projet_id': projet.id,
                'projet_titre': projet.titre,
                'freelancer_id': projet.freelancer.id,
                'freelancer_nom': projet.freelancer.nom,
                'freelancer_prenom': projet.freelancer.prenom,
                'freelancer_email': projet.freelancer.email,
                'date_debut': projet.date_creation.strftime('%Y-%m-%d'),
                'statut_projet': projet.get_statut_display(),
            })

    return JsonResponse(data, safe=False)

@csrf_exempt
@login_required
def evaluer_freelancer(request, projet_id):
    projet = get_object_or_404(Projet, id=projet_id)

    # Vérifications
    if request.user != projet.client:
        return JsonResponse({'error': "Action non autorisée"}, status=403)
    
    if not projet.freelancer:
        return JsonResponse({'error': "Aucun freelancer assigné"}, status=400)

    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            
            # Création de l'évaluation
            evaluation = Evaluation(
                projet=projet,
                client=request.user,
                freelancer=projet.freelancer,
                note=data.get('note'),
                commentaire=data.get('commentaire', '')
            )
            evaluation.save()
            
            return JsonResponse({
                'message': "Évaluation enregistrée",
                'evaluation_id': evaluation.id
            }, status=201)
            
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)

    return JsonResponse({'error': 'Méthode non autorisée'}, status=405)
@csrf_exempt
@login_required
def delete_account(request):
    if request.method == 'POST':
        user = request.user
        user.is_active = False
        user.save()
        logout(request)
        return JsonResponse({'message': 'Votre compte a été désactivé avec succès.'}, status=200)
    return JsonResponse({'error': 'Méthode non autorisée.'}, status=405)

@csrf_exempt
@login_required
def modifier_disponibilite(request):
    if not request.user.is_freelancer():
        return JsonResponse({'error': "Seuls les freelancers peuvent modifier leur disponibilité."}, status=403)

    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            form = DisponibiliteForm(data, instance=request.user)
            if form.is_valid():
                form.save()
                return JsonResponse({'message': "Votre disponibilité a été mise à jour avec succès."}, status=200)
            else:
                return JsonResponse({'errors': form.errors}, status=400)
        except json.JSONDecodeError:
            return JsonResponse({'error': "Données JSON invalides."}, status=400)

    return JsonResponse({'disponibilite': request.user.disponibilite}, status=200)

@login_required
def suivre_avancement(request):
    client = request.user
    projets = Projet.objects.filter(client=client)
    
    data = []
    for projet in projets:
        data.append({
            'id': projet.id,
            'titre': projet.titre,
            'description': projet.description,
            'budget': str(Decimal(projet.budget)),
            'date_creation': projet.date_creation.strftime('%Y-%m-%d'),
            'date_limite': projet.date_limite.strftime('%Y-%m-%d') if projet.date_limite else None,
            'statut': projet.statut
        })
    
    return JsonResponse(data, encoder=DjangoJSONEncoder, safe=False)

@login_required
def projets_freelancers_postulants(request):
    client = request.user
    projets = Projet.objects.filter(client=client).prefetch_related('postulation_set__freelancer')

    data = []
    for projet in projets:
        postulants = [
            {
                "id": p.freelancer.id,
                "nom": p.freelancer.nom,
                "prenom": p.freelancer.prenom,
                "email": p.freelancer.email
            }
            for p in projet.postulation_set.all()
        ]
        data.append({
            "projet_id": projet.id,
            "titre": projet.titre,
            "freelancers": postulants
        })
    
    return JsonResponse(data, encoder=DjangoJSONEncoder, safe=False)

def home(request):
    return JsonResponse({'message': 'Bienvenue sur la page d\'accueil de l\'application!'}, status=200)

@csrf_protect
@login_required
def consulter_utilisateurs(request):
    if not request.user.is_administrateur():
        return JsonResponse({'error': "Vous n'êtes pas autorisé à effectuer cette action."}, status=403)

    utilisateurs = Utilisateur.objects.all().values('id', 'email', 'nom', 'prenom', 'type_utilisateur', 'is_active')
    return JsonResponse({'utilisateurs': list(utilisateurs)}, status=200)

@csrf_exempt
def register_user(request):
    print(f"Requête reçue : {request.method}")  # Log de la méthode HTTP
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            print(f"Données reçues : {data}")  # Log des données reçues
            type_utilisateur = data.get('type_utilisateur')
            if type_utilisateur not in [Utilisateur.FREELANCER, Utilisateur.CLIENT, Utilisateur.ADMINISTRATEUR]:
                return JsonResponse({'error': 'Type d\'utilisateur invalide.'}, status=400)

            # Sélectionner le formulaire approprié
            if type_utilisateur == Utilisateur.FREELANCER:
                form = FreelancerRegisterForm(data)
            elif type_utilisateur == Utilisateur.CLIENT:
                form = ClientRegisterForm(data)
            else:  # Administrateur
                form = ClientRegisterForm(data)

            if form.is_valid():
                user = form.save(commit=False)
                user.type_utilisateur = type_utilisateur
                user.is_staff = True if type_utilisateur == Utilisateur.ADMINISTRATEUR else False
                user.save()
                return JsonResponse({'message': f"Compte {type_utilisateur} créé avec succès!"}, status=201)
            else:
                print(f"Erreurs du formulaire : {form.errors}")  # Log des erreurs du formulaire
                return JsonResponse({'errors': form.errors}, status=400)
        except json.JSONDecodeError:
            return JsonResponse({'error': 'Données JSON invalides'}, status=400)
    return JsonResponse({'error': 'Méthode non autorisée'}, status=405)
@csrf_exempt
@login_required
def update_profile(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            user = request.user
            user.nom = data.get('nom', user.nom)
            user.prenom = data.get('prenom', user.prenom)
            user.competence = data.get('competence', user.competence)
            user.tarif_horaire = data.get('tarif_horaire', user.tarif_horaire)
            user.portfolio = data.get('portfolio', user.portfolio)
            user.entreprise = data.get('entreprise', user.entreprise)
            user.secteur_activite = data.get('secteur_activite', user.secteur_activite)
            user.save()
            return JsonResponse({'message': "Profil mis à jour avec succès."}, status=200)
        except json.JSONDecodeError:
            return JsonResponse({'error': "Données JSON invalides."}, status=400)

    return JsonResponse({
        'nom': request.user.nom,
        'prenom': request.user.prenom,
        'competence': getattr(request.user, 'competence', None),
        'tarif_horaire': getattr(request.user, 'tarif_horaire', None),
        'portfolio': getattr(request.user, 'portfolio', None),
        'entreprise': getattr(request.user, 'entreprise', None),
        'secteur_activite': getattr(request.user, 'secteur_activite', None),
    }, status=200)
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def mes_projets_api(request):
    # Cette vue utilise le système d'authentification DRF
    projets = Projet.objects.filter(client=request.user)
    serializer = ProjetSerializer(projets, many=True)
    return Response(serializer.data)
#freelancer_suppression
@csrf_exempt
@login_required
def supprimer_mon_compte(request):
    if request.method == 'DELETE':
        request.user.delete()
        return JsonResponse({'message': "Votre compte a été supprimé avec succès."}, status=200)
    return JsonResponse({'error': "Méthode non autorisée."}, status=405)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def obtenir_profil_utilisateur(request):
    """Retourne les infos de l'utilisateur connecté"""
    serializer = UserSerializer(request.user)
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def obtenir_projet(request, projet_id):
    """Retourne les infos du projet"""
    try:
        projet = Projet.objects.get(id=projet_id)
        
        # Vérifier que l'utilisateur fait partie du projet
        if request.user not in [projet.client, projet.freelancer]:
            return Response({'error': 'Accès non autorisé'}, status=403)
        
        serializer = ProjetSerializer(projet)
        return Response(serializer.data)
        
    except Projet.DoesNotExist:
        return Response({'error': 'Projet non trouvé'}, status=404)
