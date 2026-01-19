from django.db import models
from django.contrib.auth.models import AbstractBaseUser, PermissionsMixin, BaseUserManager
from django.conf import settings
from django.forms import ValidationError
from django.utils.timezone import now

class CustomUserManager(BaseUserManager):
    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError("L'email est obligatoire")
        email = self.normalize_email(email)
        user = self.model(email=email, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        extra_fields.setdefault('type_utilisateur', Utilisateur.ADMINISTRATEUR)
        return self.create_user(email, password, **extra_fields)


class Utilisateur(AbstractBaseUser, PermissionsMixin):
    FREELANCER = 'freelancer'
    CLIENT = 'client'
    ADMINISTRATEUR = 'administrateur'

    TYPE_CHOICES = [
        (FREELANCER, 'Freelancer'),
        (CLIENT, 'Client'),
        (ADMINISTRATEUR, 'Administrateur'),
    ]

    email = models.EmailField(unique=True)
    nom = models.CharField(max_length=255)
    prenom = models.CharField(max_length=255)
    type_utilisateur = models.CharField(max_length=20, choices=TYPE_CHOICES)
    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=False)

    # Champs spécifiques aux freelancers
    competence = models.TextField(blank=True, null=True)
    tarif_horaire = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True)
    portfolio = models.URLField(blank=True, null=True)
    disponibilite = models.BooleanField(default=True)

    # Champs spécifiques aux clients
    entreprise = models.CharField(max_length=255, blank=True, null=True)
    secteur_activite = models.CharField(max_length=255, blank=True, null=True)
    budget = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True)

    # Champs spécifiques aux administrateurs (si nécessaires)
    date_inscription = models.DateTimeField(default=now)

    objects = CustomUserManager()

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['nom', 'prenom']
    def save(self, *args, **kwargs):
        # Si l'utilisateur n'est pas un freelancer, on force disponibilité à False
        if self.type_utilisateur != self.FREELANCER:
            self.disponibilite = False
        super().save(*args, **kwargs)

    def is_freelancer(self):
        return self.type_utilisateur == self.FREELANCER

    def is_client(self):
        return self.type_utilisateur == self.CLIENT

    def is_administrateur(self):
        return self.type_utilisateur == self.ADMINISTRATEUR

    def __str__(self):
        return self.email
    


class Projet(models.Model):
    STATUS_EN_ATTENTE = 'en_attente'
    STATUS_EN_COURS = 'en_cours'
    STATUS_TERMINE = 'termine'

    STATUS_CHOICES = [
        (STATUS_EN_ATTENTE, 'En attente'),
        (STATUS_EN_COURS, 'En cours'),
        (STATUS_TERMINE, 'Terminé'),
    ]

    client = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='projets')
    freelancer = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name='missions')
    titre = models.CharField(max_length=255)
    description = models.TextField()
    budget = models.DecimalField(max_digits=10, decimal_places=2)
    date_limite = models.DateField(null=True, blank=True)
    statut = models.CharField(max_length=20, choices=STATUS_CHOICES, default=STATUS_EN_ATTENTE)
    date_creation = models.DateTimeField(default=now)

    def __str__(self):
        return self.titre

    def to_json(self):
        return {
            "id": self.id,
            "titre": self.titre,
            "description": self.description,
            "budget": float(self.budget),
            "date_limite": self.date_limite.isoformat() if self.date_limite else None,
            "statut": self.statut,
            "date_creation": self.date_creation.isoformat(),
            "client": {
                "id": self.client.id,
                "email": self.client.email,
                "nom": self.client.nom,
                "prenom": self.client.prenom,
            } if self.client else None,
            "freelancer": {
                "id": self.freelancer.id,
                "email": self.freelancer.email,
                "nom": self.freelancer.nom,
                "prenom": self.freelancer.prenom,
            } if self.freelancer else None,
        }


class Postulation(models.Model):
    freelancer = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        limit_choices_to={'type_utilisateur': 'freelancer'}
    )
    projet = models.ForeignKey(Projet, on_delete=models.CASCADE)
    message = models.TextField(blank=True)
    date_postulation = models.DateTimeField(default=now)

    def __str__(self):
        return f"{self.freelancer.email} a postulé à {self.projet.titre}"

class Evaluation(models.Model):
    projet = models.ForeignKey(Projet, on_delete=models.CASCADE, related_name='evaluations')
    client = models.ForeignKey(Utilisateur, on_delete=models.CASCADE, related_name='evaluations_donnees')
    freelancer = models.ForeignKey(Utilisateur, on_delete=models.CASCADE, related_name='evaluations_recues')
    note = models.IntegerField(choices=[(i, str(i)) for i in range(1, 6)], verbose_name="Note (1 à 5)")
    commentaire = models.TextField(blank=True, verbose_name="Commentaire")
    date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Évaluation de {self.freelancer} pour {self.projet.titre} ({self.note}/5)"


