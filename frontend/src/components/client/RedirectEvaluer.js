import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const RedirectEvaluer = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProjetId = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/freelancers-a-evaluer/', {
          credentials: 'include',
        });
        
        if (!response.ok) throw new Error('Erreur de chargement');
        
        const data = await response.json();
        if (data.length > 0) {
          navigate(`/client/evaluer-freelancer/${data[0].projet_id}`, {
            state: { freelancer: data[0] }
          });
        } else {
          navigate('/client/freelancers-a-evaluer', {
            state: { info: "Aucun freelancer à évaluer" }
          });
        }
      } catch (err) {
        navigate('/client/freelancers-a-evaluer', {
          state: { error: err.message }
        });
      }
    };

    fetchProjetId();
  }, [navigate]);

  return (
    <div className="text-center mt-5">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Chargement...</span>
      </div>
      <p>Redirection en cours...</p>
    </div>
  );
};

export default RedirectEvaluer;