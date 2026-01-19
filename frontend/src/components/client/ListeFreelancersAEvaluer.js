import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ListeFreelancersAEvaluer = () => {
  const navigate = useNavigate();
  const [freelancers, setFreelancers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Fonction pour récupérer les freelancers depuis l'API
  useEffect(() => {
    const fetchFreelancers = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:8000/api/freelancers-a-evaluer/', {
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          setFreelancers(data);
        } else {
          setError('Erreur lors du chargement des données');
        }
      } catch (err) {
        setError(err.message);
        console.error('Erreur:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchFreelancers();
  }, []);

  // Fonction corrigée pour naviguer vers la page d'évaluation
  const handleEvaluer = (projetId, freelancer) => {
    console.log(`Évaluer projet ${projetId}:`, freelancer);
    navigate(`/client/evaluer-freelancer/${projetId}`, { state: { freelancer } });
  };

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <p style={styles.loadingText}>
          Chargement des freelancers...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.errorContainer}>
        <div style={styles.errorIcon}>⚠️</div>
        <h3 style={styles.errorTitle}>Erreur de chargement</h3>
        <p style={styles.errorMessage}>{error}</p>
        <button style={styles.retryButton} onClick={() => window.location.reload()}>
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>
          <span style={styles.titleIcon}>👥</span>
          Freelancers à évaluer
        </h1>
        <div style={styles.subtitle}>
          {freelancers.length} freelancer{freelancers.length > 1 ? 's' : ''} en attente d'évaluation
        </div>
      </div>

      {freelancers.length === 0 ? (
        <div style={styles.emptyState}>
          <div style={styles.emptyIcon}>📝</div>
          <h3 style={styles.emptyTitle}>Aucune évaluation en attente</h3>
          <p style={styles.emptyMessage}>
            Tous vos freelancers ont été évalués !
          </p>
        </div>
      ) : (
        <div style={styles.cardGrid}>
          {freelancers.map((item, index) => (
            <div 
              key={`${item.projet_id}-${index}`} 
              style={{
                ...styles.card,
                animationDelay: `${index * 0.1}s`
              }}
            >
              <div style={styles.cardHeader}>
                <div style={styles.avatar}>
                  {item.freelancer_prenom.charAt(0)}{item.freelancer_nom.charAt(0)}
                </div>
                <div style={styles.freelancerInfo}>
                  <h3 style={styles.freelancerName}>
                    {item.freelancer_prenom} {item.freelancer_nom}
                  </h3>
                  <p style={styles.freelancerEmail}>
                    {item.freelancer_email}
                  </p>
                </div>
              </div>

              <div style={styles.projectInfo}>
                <div style={styles.projectTitle}>
                  <span style={styles.projectIcon}>🚀</span>
                  {item.projet_titre}
                </div>
                <div style={styles.projectDate}>
                  <span style={styles.dateIcon}>📅</span>
                  Depuis le {new Date(item.date_debut).toLocaleDateString('fr-FR')}
                </div>
              </div>

              <button
                style={styles.evaluateButton}
                onClick={() => handleEvaluer(item.projet_id, item)}
                onMouseEnter={(e) => {
                  e.target.style.background = styles.evaluateButtonHover.background;
                  e.target.style.transform = styles.evaluateButtonHover.transform;
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = styles.evaluateButton.background;
                  e.target.style.transform = 'none';
                }}
              >
                <span style={styles.buttonIcon}>⭐</span>
                Évaluer
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '2rem',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  },
  
  header: {
    textAlign: 'center',
    marginBottom: '3rem'
  },
  
  title: {
    fontSize: '2.5rem',
    fontWeight: '700',
    color: 'white',
    margin: '0 0 0.5rem 0',
    textShadow: '0 2px 4px rgba(0,0,0,0.3)'
  },
  
  titleIcon: {
    marginRight: '0.5rem'
  },
  
  subtitle: {
    fontSize: '1.1rem',
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '400'
  },
  
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  
  spinner: {
    width: '60px',
    height: '60px',
    border: '4px solid rgba(255,255,255,0.3)',
    borderTop: '4px solid white',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
    marginBottom: '1rem'
  },
  
  loadingText: {
    color: 'white',
    fontSize: '1.2rem',
    fontWeight: '500'
  },
  
  errorContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    textAlign: 'center',
    padding: '2rem'
  },
  
  errorIcon: {
    fontSize: '4rem',
    marginBottom: '1rem'
  },
  
  errorTitle: {
    color: 'white',
    fontSize: '1.8rem',
    fontWeight: '600',
    margin: '0 0 1rem 0'
  },
  
  errorMessage: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: '1.1rem',
    marginBottom: '2rem'
  },
  
  retryButton: {
    background: 'rgba(255,255,255,0.2)',
    border: '2px solid white',
    color: 'white',
    padding: '0.75rem 2rem',
    borderRadius: '50px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    backdropFilter: 'blur(10px)'
  },
  
  emptyState: {
    textAlign: 'center',
    background: 'rgba(255,255,255,0.1)',
    borderRadius: '20px',
    padding: '4rem 2rem',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255,255,255,0.2)',
    maxWidth: '500px',
    margin: '0 auto'
  },
  
  emptyIcon: {
    fontSize: '4rem',
    marginBottom: '1rem'
  },
  
  emptyTitle: {
    color: 'white',
    fontSize: '1.5rem',
    fontWeight: '600',
    margin: '0 0 1rem 0'
  },
  
  emptyMessage: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: '1rem',
    margin: '0'
  },
  
  cardGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '2rem',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  
  card: {
    background: 'rgba(255,255,255,0.95)',
    borderRadius: '20px',
    padding: '2rem',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255,255,255,0.3)',
    transition: 'all 0.3s ease',
    animation: 'slideInUp 0.6s ease forwards',
    opacity: '0',
    transform: 'translateY(30px)'
  },
  
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '1.5rem'
  },
  
  avatar: {
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontSize: '1.2rem',
    fontWeight: '700',
    marginRight: '1rem',
    flexShrink: 0
  },
  
  freelancerInfo: {
    flex: 1
  },
  
  freelancerName: {
    fontSize: '1.3rem',
    fontWeight: '700',
    color: '#2d3748',
    margin: '0 0 0.25rem 0'
  },
  
  freelancerEmail: {
    fontSize: '0.9rem',
    color: '#718096',
    margin: '0'
  },
  
  projectInfo: {
    marginBottom: '2rem'
  },
  
  projectTitle: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: '0.75rem',
    display: 'flex',
    alignItems: 'center'
  },
  
  projectIcon: {
    marginRight: '0.5rem'
  },
  
  projectDate: {
    fontSize: '0.9rem',
    color: '#718096',
    display: 'flex',
    alignItems: 'center'
  },
  
  dateIcon: {
    marginRight: '0.5rem'
  },
  
  evaluateButton: {
    width: '100%',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    border: 'none',
    color: 'white',
    padding: '1rem 2rem',
    borderRadius: '50px',
    fontSize: '1.1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
  },
  
  evaluateButtonHover: {
    background: 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)',
    transform: 'translateY(-2px)'
  },
  
  buttonIcon: {
    marginRight: '0.5rem'
  }
};

// Add CSS animations
const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  
  @keyframes slideInUp {
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .card:hover {
    transform: translateY(-5px) !important;
    box-shadow: 0 15px 40px rgba(0,0,0,0.25) !important;
  }
`;
document.head.appendChild(styleSheet);

export default ListeFreelancersAEvaluer;