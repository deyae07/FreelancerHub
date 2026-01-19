import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import 'bootstrap/dist/css/bootstrap.min.css';

const SuivreAvancement = () => {
  const [projets, setProjets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProjetsClient = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/client/projets/suivi', {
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

    fetchProjetsClient();
  }, []);

  const handleVoirDetails = (projetId) => {
    navigate(`/projets/${projetId}`);
  };

  const getStatusClass = (statut) => {
    const classes = {
      'en_attente': 'bg-warning',
      'en_cours': 'bg-primary',
      'termine': 'bg-success'
    };
    return classes[statut] || 'bg-secondary';
  };

  const getStatusText = (statut) => {
    const texts = {
      'en_attente': 'En attente',
      'en_cours': 'En cours',
      'termine': 'Terminé'
    };
    return texts[statut] || statut;
  };

  if (loading) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="d-flex justify-content-center align-items-center vh-100"
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
        }}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="spinner-border text-light"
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
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          minHeight: '100vh',
          padding: '2rem'
        }}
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
      style={{
        background: 'black',
        minHeight: '100vh'
      }}
    >
      <motion.h2 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-4 text-center text-white"
      >
        <i className="bi bi-list-task me-2"></i>
        Suivi des Projets
      </motion.h2>
      
      <AnimatePresence>
        {projets.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card shadow-sm text-center py-5"
            style={{
              backdropFilter: 'blur(10px)',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}
          >
            <i className="bi bi-inbox text-white" style={{ fontSize: '3rem' }}></i>
            <h4 className="mt-3 text-white">Aucun projet à suivre</h4>
            <p className="text-white-50">Vous n'avez pas encore de projets en cours</p>
          </motion.div>
        ) : (
          <div className="row g-4">
            {projets.map((projet, index) => (
              <motion.div
                key={projet.id}
                className="col-md-6 col-lg-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -5 }}
              >
                <motion.div 
                  className="card h-100 shadow-sm"
                  whileHover={{ boxShadow: '0 10px 20px rgba(0,0,0,0.2)' }}
                  style={{
                    border: 'none',
                    backdropFilter: 'blur(10px)',
                    backgroundColor: 'rgba(255, 255, 255, 0.95)'
                  }}
                >
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <h5 className="card-title mb-0">{projet.titre}</h5>
                      <span className={`badge ${getStatusClass(projet.statut)}`}>
                        {getStatusText(projet.statut)}
                      </span>
                    </div>
                    
                    <p className="card-text text-muted mb-3">
                      {projet.description.substring(0, 100)}...
                    </p>
                    
                    <div className="mb-3">
                      <div className="d-flex justify-content-between mb-1">
                        <small className="text-muted">Budget</small>
                        <small className="fw-bold">{projet.budget} €</small>
                      </div>
                      <div className="progress" style={{ height: '6px' }}>
                        <div 
                          className={`progress-bar ${getStatusClass(projet.statut)}`}
                          style={{ 
                            width: projet.statut === 'en_attente' ? '30%' : 
                                   projet.statut === 'en_cours' ? '70%' : '100%'
                          }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="d-flex justify-content-between text-muted small">
                      <div>
                        <i className="bi bi-calendar me-1"></i>
                        {projet.date_limite || 'Non spécifiée'}
                      </div>
                    </div>
                  </div>
                  <div className="card-footer bg-black border-0 pt-0">
                    <motion.button 
                      className="btn btn-primary w-100"
                      onClick={() => handleVoirDetails(projet.id)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        border: 'none'
                      }}
                    >
                      <i className="bi bi-eye-fill me-2"></i>
                      Voir détails
                    </motion.button>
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

export default SuivreAvancement;