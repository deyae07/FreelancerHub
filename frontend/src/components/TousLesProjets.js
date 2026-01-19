import React, { useEffect, useState } from 'react';

function getCookie(name) {
  let cookieValue = null;
  if (document.cookie && document.cookie !== '') {
    const cookies = document.cookie.split(';');
    for (let cookie of cookies) {
      cookie = cookie.trim();
      if (cookie.startsWith(name + '=')) {
        cookieValue = decodeURIComponent(cookie.slice(name.length + 1));
        break;
      }
    }
  }
  return cookieValue;
}

const TousLesProjets = () => {
  const [projetsDisponibles, setProjetsDisponibles] = useState([]);
  const [projetsAttribues, setProjetsAttribues] = useState([]);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const csrftoken = getCookie('csrftoken');

  useEffect(() => {
    fetch('http://localhost:8000/api/consulter-projets/', {
      credentials: 'include',
    })
      .then((res) => {
        if (!res.ok) throw new Error("Erreur lors du chargement des projets.");
        return res.json();
      })
      .then((data) => {
        setProjetsDisponibles(data.projets_disponibles || []);
        setProjetsAttribues(data.projets_attribues || []);
      })
      .catch((err) => {
        setError(err.message);
      });
  }, []);

  const postuler = async (projetId) => {
    try {
      const res = await fetch(`http://localhost:8000/api/postuler-projet/${projetId}/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': csrftoken,
        },
        credentials: 'include',
      });

      const data = await res.json();
      if (res.ok) {
        setMessage(data.message);
        // recharger les projets après postulation
        window.location.reload();
      } else {
        setError(data.error || "Une erreur s’est produite.");
      }
    } catch (err) {
      setError("Erreur réseau.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-8 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Tous les projets</h2>

      {message && <div className="mb-4 p-3 bg-green-100 text-green-800 rounded">{message}</div>}
      {error && <div className="mb-4 p-3 bg-red-100 text-red-800 rounded">{error}</div>}

      <h3 className="text-xl font-semibold mt-6 mb-2">📌 Projets disponibles</h3>
      {projetsDisponibles.length === 0 ? (
        <p>Aucun projet disponible pour le moment.</p>
      ) : (
        projetsDisponibles.map((projet) => (
          <div key={projet.id} className="border p-4 mb-4 rounded shadow-sm">
            <h4 className="text-lg font-semibold">{projet.titre}</h4>
            <p>{projet.description}</p>
            <p className="text-sm text-gray-600">💰 Budget : {projet.budget} €</p>
            <p className="text-sm text-gray-600">📅 Date limite : {projet.date_limite || "Non spécifiée"}</p>
            <button
              onClick={() => postuler(projet.id)}
              className="mt-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Postuler
            </button>
          </div>
        ))
      )}

      <h3 className="text-xl font-semibold mt-8 mb-2">✅ Vos projets attribués</h3>
      {projetsAttribues.length === 0 ? (
        <p>Aucun projet attribué.</p>
      ) : (
        projetsAttribues.map((projet) => (
          <div key={projet.id} className="border p-4 mb-4 rounded shadow-sm bg-gray-50">
            <h4 className="text-lg font-semibold">{projet.titre}</h4>
            <p>{projet.description}</p>
            <p className="text-sm text-gray-600">💰 Budget : {projet.budget} €</p>
            <p className="text-sm text-gray-600">📅 Date limite : {projet.date_limite || "Non spécifiée"}</p>
            <p className="text-sm text-green-700">🚀 Statut : {projet.statut}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default TousLesProjets;
