import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { motion, AnimatePresence } from 'framer-motion';
import './ProjetsClient.css';

const ListeProjetsClient = () => {
  const [projets, setProjets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const chargerProjets = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/client/projets/', {
          credentials: 'include'
        });

        if (!response.ok) {
          throw new Error('Erreur lors du chargement des projets');
        }

        const data = await response.json();
        setProjets(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    chargerProjets();
  }, []);

  const getBadgeColor = (statut) => {
    switch(statut) {
      case 'en_attente': return 'bg-secondary';
      case 'en_cours': return 'bg-warning';
      case 'termine': return 'bg-success';
      default: return 'bg-info';
    }
  };

  if (loading) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="d-flex justify-content-center align-items-center vh-100"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="spinner-border text-primary"
          style={{ width: '3rem', height: '3rem' }}
          role="status"
        >
          <span className="visually-hidden">Chargement...</span>
        </motion.div>
      </motion.div>
    );
  }

  if (error) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="container mt-5"
      >
        <motion.div
          animate={{ 
            x: [0, -5, 5, -5, 5, 0],
          }}
          transition={{ duration: 0.5 }}
          className="alert alert-danger shadow-lg"
        >
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          {error}
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="container py-5"
    >
      <motion.div 
        className="d-flex justify-content-between align-items-center mb-4"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <h1 className="h3 mb-0">
          <i className="bi bi-folder-fill text-primary me-2"></i>
          Mes Projets
        </h1>
        <motion.button 
          className="btn btn-primary"
          onClick={() => navigate('/client/creer-projet')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <i className="bi bi-plus-lg me-2"></i>
          Nouveau Projet
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {projets.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card shadow-lg border-0"
          >
            <div className="card-body text-center py-5">
              <motion.i 
                className="bi bi-folder-x text-muted"
                style={{ fontSize: '3rem' }}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              ></motion.i>
              <h4 className="mt-3">Aucun projet créé</h4>
              <p className="text-muted">Commencez par créer votre premier projet</p>
              <motion.button 
                className="btn btn-primary mt-3"
                onClick={() => navigate('/client/creer-projet')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Créer un projet
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {projets.map((projet, index) => (
              <motion.div
                key={projet.id}
                className="col"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                layout
              >
                <motion.div 
                  className="card h-100 shadow-sm border-0 projet-card"
                  whileHover={{ 
                    y: -10,
                    boxShadow: '0 15px 30px rgba(0,0,0,0.12)'
                  }}
                >
                  <div className="card-header d-flex justify-content-between align-items-center">
                    <motion.span 
                      className={`badge ${getBadgeColor(projet.statut)}`}
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2 + index * 0.05 }}
                    >
                      {projet.statut === 'en_attente' ? 'En attente' : 
                       projet.statut === 'en_cours' ? 'En cours' : 'Terminé'}
                    </motion.span>
                    <small className="text-muted">
                      #{projet.id}
                    </small>
                  </div>
                  <div className="card-body">
                    <h5 className="card-title">{projet.titre}</h5>
                    <p className="card-text text-muted">{projet.description.substring(0, 100)}...</p>
                    
                    <div className="mb-3">
                      <div className="d-flex justify-content-between mb-1">
                        <small>Budget</small>
                        <small className="fw-bold">{projet.budget} €</small>
                      </div>
                      <div className="progress" style={{height: '6px'}}>
                        <motion.div 
                          className={`progress-bar ${getBadgeColor(projet.statut)}`}
                          initial={{ width: 0 }}
                          animate={{ 
                            width: projet.statut === 'en_attente' ? '30%' : 
                                   projet.statut === 'en_cours' ? '70%' : '100%'
                          }}
                          transition={{ delay: 0.3 + index * 0.05, duration: 0.8 }}
                        ></motion.div>
                      </div>
                    </div>
                  </div>
                  <div className="card-footer bg-white border-0">
                    <div className="d-flex justify-content-between">
                      <motion.button 
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => navigate(`/client/suivre-avancement/${projet.id}`)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <i className="bi bi-eye-fill me-1"></i> Suivre
                      </motion.button>
                      <small className="text-muted align-self-center">
                        {new Date(projet.date_creation).toLocaleDateString()}
                      </small>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ListeProjetsClient;