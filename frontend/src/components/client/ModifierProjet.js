import React, { useEffect, useState, useContext, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { motion } from 'framer-motion';
import 'bootstrap/dist/css/bootstrap.min.css';

const ModifierProjet = () => {
  const [projets, setProjets] = useState([]);
  const [projetSelectionne, setProjetSelectionne] = useState(null);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(true);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  // Fonction utilitaire pour les dates
  const formatDate = useCallback((dateString) => 
    dateString ? new Date(dateString).toLocaleDateString('fr-FR') : 'Non définie',
    []
  );

  const toDateInputFormat = useCallback((dateString) => 
    dateString ? new Date(dateString).toISOString().split('T')[0] : '',
    []
  );

  // Récupération du cookie CSRF
  const getCookie = useCallback((name) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
  }, []);

  // Fetch des projets avec gestion d'erreur améliorée
  const fetchProjets = useCallback(async () => {
    setLoading(true);
    try {
      if (!user) {
        navigate('/login', { state: { from: '/modifier-projet' } });
        return;
      }

      const csrfToken = getCookie('csrftoken');
      const response = await fetch('http://127.0.0.1:8000/api/mes-projets/', {
        method: 'GET',
        credentials: 'include',
        headers: {
          'Accept': 'application/json',
          'X-CSRFToken': csrfToken,
          ...(user?.token && { 'Authorization': `Bearer ${user.token}` })
        }
      });

      if (response.status === 401 || response.status === 403) {
        logout();
        navigate('/login', { state: { from: '/modifier-projet' } });
        return;
      }

      if (!response.ok) {
        throw new Error(`Erreur ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      setProjets(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Fetch error:', error);
      setMessage({ text: error.message || 'Erreur de chargement', type: 'error' });
    } finally {
      setLoading(false);
    }
  }, [user, getCookie, logout, navigate]);

  useEffect(() => {
    fetchProjets();
  }, [fetchProjets]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProjetSelectionne(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!projetSelectionne) return;

    try {
      const csrfToken = getCookie('csrftoken');
      const response = await fetch(`http://127.0.0.1:8000/api/projets/${projetSelectionne.id}/modifier/`, {
        method: 'PUT',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': csrfToken,
          ...(user?.token && { 'Authorization': `Bearer ${user.token}` })
        },
        body: JSON.stringify({
          ...projetSelectionne,
          date_limite: projetSelectionne.date_limite || null
        })
      });

      if (response.status === 401 || response.status === 403) {
        throw new Error('Session expirée');
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || 'Échec de la modification');
      }

      const updatedProjet = await response.json();
      setProjets(projets.map(p => p.id === updatedProjet.id ? updatedProjet : p));
      setMessage({ text: 'Projet mis à jour avec succès', type: 'success' });
      
      setTimeout(() => {
        setProjetSelectionne(null);
        setMessage({ text: '', type: '' });
      }, 2000);
    } catch (error) {
      console.error('Submit error:', error);
      setMessage({ text: error.message, type: 'error' });
      if (error.message.includes('expirée')) {
        logout();
        navigate('/login', { state: { from: '/modifier-projet' } });
      }
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-50">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="container py-4"
    >
      <div className="card shadow">
        <div className="card-header bg-primary text-white">
          <h2 className="h4 mb-0">Gestion des projets</h2>
        </div>

        <div className="card-body">
          {message.text && (
            <div className={`alert alert-${message.type} alert-dismissible fade show`}>
              {message.text}
              <button 
                type="button" 
                className="btn-close" 
                onClick={() => setMessage({ text: '', type: '' })}
              />
            </div>
          )}

          {!projetSelectionne ? (
            <>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h3 className="h5 mb-0">Vos projets</h3>
                <button 
                  className="btn btn-sm btn-primary"
                  onClick={() => navigate('/client/creer-projet')}
                >
                  Nouveau projet
                </button>
              </div>

              {projets.length === 0 ? (
                <div className="text-center py-4">
                  <p className="text-muted">Aucun projet à afficher</p>
                </div>
              ) : (
                <div className="list-group">
                  {projets.map(projet => (
                    <div key={projet.id} className="list-group-item list-group-item-action">
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <h5 className="mb-1">{projet.titre}</h5>
                          <small className="text-muted">
                            Budget: {projet.budget}€ • Date limite: {formatDate(projet.date_limite)}
                          </small>
                        </div>
                        <button
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => setProjetSelectionne({
                            ...projet,
                            date_limite: toDateInputFormat(projet.date_limite)
                          })}
                        >
                          Modifier
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
            >
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h3 className="h5 mb-0">Modifier: {projetSelectionne.titre}</h3>
                <button
                  className="btn btn-sm btn-outline-secondary"
                  onClick={() => setProjetSelectionne(null)}
                >
                  Retour
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Titre</label>
                  <input
                    type="text"
                    className="form-control"
                    name="titre"
                    value={projetSelectionne.titre || ''}
                    onChange={handleChange}
                    required
                    minLength={3}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    name="description"
                    value={projetSelectionne.description || ''}
                    onChange={handleChange}
                    rows={4}
                    required
                    minLength={10}
                  />
                </div>

                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <label className="form-label">Budget (€)</label>
                    <div className="input-group">
                      <span className="input-group-text">€</span>
                      <input
                        type="number"
                        className="form-control"
                        name="budget"
                        value={projetSelectionne.budget || ''}
                        onChange={handleChange}
                        required
                        min={0}
                        step="0.01"
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Date limite</label>
                    <input
                      type="date"
                      className="form-control"
                      name="date_limite"
                      value={projetSelectionne.date_limite || ''}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                </div>

                <div className="d-flex justify-content-end gap-2">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setProjetSelectionne(null)}
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                  >
                    Enregistrer
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ModifierProjet;