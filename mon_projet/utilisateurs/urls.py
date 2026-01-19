from django.urls import path, include
from . import views
from .views import count_projets_client,  liste_freelancers,  obtenir_projet, profile, supprimer_mon_compte, evaluer_freelancer
from .views import update_profile
from .views import mes_projets_api

urlpatterns = [
    # Page d'accueil
    path('', views.home, name='home'),
    # Authentification et inscription
    path('register/', views.register_user, name='register_user'),
    path('login/', views.user_login, name='login'),
    path('logout/', views.user_logout, name='logout'),
    # Profil utilisateur
    path('profile/', views.profile, name='profile'),
    path('profile/update/', views.update_profile, name='update_profile'),
    path('delete_account/', views.delete_account, name='delete_account'),
    # Tableau de bord
    path('dashboard/', views.dashboard, name='dashboard'),
    # Projets
    path('projets/creer/', views.creer_projet, name='creer_projet'),
    path('projets/consulter/', views.consulter_projets, name='consulter_projets'),
    path('projets/<int:projet_id>/postuler/', views.postuler_projet, name='postuler_projet'),
    path('projets/<int:projet_id>/modifier/', views.modifier_projet, name='modifier_projet'),
    path('projets/<int:projet_id>/supprimer/', views.supprimer_projet, name='supprimer_projet'),
    path('projets/<int:projet_id>/suivre/', views.suivre_avancement, name='suivre_avancement'),
    # Disponibilité freelancer
    path('freelancer/disponibilite/', views.modifier_disponibilite, name='modifier_disponibilite'),
    # Évaluations
path('api/evaluer-a-freelancer/<int:projet_id>/', views.evaluer_freelancer, name='evaluer_freelancer_api'),    # API
    path('api/login/', views.user_login, name='login'),
    path('api/profil/', profile),
    path('api/profile/update/', update_profile, name='update_profile'),
    path('api/projets/creer/', views.creer_projet, name='creer_projet'),
    path('api/mes-projets/', views.mes_projets, name='mes_projets'),
    path('api/projets/<int:projet_id>/modifier/', views.modifier_projet, name='modifier_projet'),
    path('api/mes-projets/', mes_projets_api, name='mes_projets_api'),
    path('api/delete-my-account/', supprimer_mon_compte, name='supprimer_mon_compte'),
    path('api/modifier_disponibilite/', views.modifier_disponibilite, name='modifier_disponibilite'),
    path('projets/<int:projet_id>/supprimer/', views.supprimer_projet, name='supprimer_projet'),
    path('api/freelancers/', liste_freelancers, name='liste_freelancers'),
    path('api/freelancers-a-evaluer/', views.freelancers_a_evaluer, name='freelancers_a_evaluer'),
    path('api/consulter-projets/', views.consulter_projets, name='consulter_projets'),
    path('api/postuler-projet/<int:projet_id>/', views.postuler_projet, name='postuler_projet'),
    path('api/client/projets/suivi', views.suivre_avancement, name='projets_client_avancement'),
    path('api/client/projets-freelancers', views.projets_freelancers_postulants, name='projets_freelancers_postulants'),
]

