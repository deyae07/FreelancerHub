import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import 'bootstrap/dist/css/bootstrap.min.css';

// Icônes SVG intégrées
const Icons = {
  title: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M5 5h3v6h6V5h3v14h-3v-6H8v6H5V5z"/>
    </svg>
  ),
  description: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 5h18v2H3V5zm0 6h18v2H3v-2zm0 6h18v2H3v-2z"/>
    </svg>
  ),
  budget: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2v2h7v16H5V4h7V2H3v20h18V2h-9zm0 6h2v2h2v2h-4v-4zm-4 4h2v2H8v-2zm6 2h-2v2h2v-2zm0 0h2v2h-2v-2zm-6 2H6v2h2v-2z"/>
    </svg>
  ),
  calendar: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 4h-2V2h-2v2H9V2H7v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM9 14H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2zm-8 4H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z"/>
    </svg>
  ),
  arrowRight: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
    </svg>
  ),
  arrowLeft: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/>
    </svg>
  ),
  check: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
    </svg>
  ),
  error: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
    </svg>
  )
};

// Fonction pour récupérer le token CSRF
function getCookie(name) {
  let cookieValue = null;
  if (document.cookie && document.cookie !== '') {
    const cookies = document.cookie.split(';');
    for (let i = 0; i < cookies.length; i++) {
      const cookie = cookies[i].trim();
      if (cookie.substring(0, name.length + 1) === (name + '=')) {
        cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
        break;
      }
    }
  }
  return cookieValue;
}

const CreerProjet = () => {
  const [formData, setFormData] = useState({
    titre: "",
    description: "",
    budget: "",
    date_limite: ""
  });
  const [currentStep, setCurrentStep] = useState(1);
  const [message, setMessage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Effacer l'erreur si l'utilisateur commence à taper
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const nextStep = () => {
    // Validation avant de passer à l'étape suivante
    if (currentStep === 1 && (!formData.titre || !formData.description)) {
      setErrors({
        titre: !formData.titre ? "Ce champ est requis" : null,
        description: !formData.description ? "Ce champ est requis" : null
      });
      return;
    }
    
    if (currentStep === 2 && !formData.budget) {
      setErrors({
        budget: "Ce champ est requis"
      });
      return;
    }
    
    setCurrentStep(prev => prev + 1);
  };

  const prevStep = () => setCurrentStep(prev => prev - 1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);
    setErrors({});

    try {
      const response = await fetch("http://localhost:8000/api/projets/creer/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": getCookie("csrftoken"),
        },
        credentials: "include",
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        const error = new Error(data.error || "Erreur lors de la création du projet");
        error.errors = data.errors || {};
        throw error;
      }

      setMessage({
        type: "success",
        text: data.message || "Projet créé avec succès!",
        icon: Icons.check
      });

      // Réinitialiser le formulaire
      setFormData({
        titre: "",
        description: "",
        budget: "",
        date_limite: ""
      });
      setCurrentStep(1);

    } catch (error) {
      setMessage({
        type: "error",
        text: error.message,
        icon: Icons.error
      });
      setErrors(error.errors || {});
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      className="min-vh-100 d-flex align-items-center justify-content-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{
        background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)",
        color: "#f8f9fa"
      }}
    >
      <motion.div 
        className="w-100 rounded-4 overflow-hidden"
        style={{ maxWidth: '640px' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <motion.div
          className="p-4 border-bottom"
          style={{ 
            background: "rgba(30, 30, 30, 0.8)",
            backdropFilter: "blur(10px)",
            borderColor: "rgba(255, 255, 255, 0.1) !important"
          }}
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="h4 fw-bold mb-2 text-white">Nouveau Projet</h1>
          <p className="text-white-50 small">Remplissez les détails de votre projet</p>
          
          <div className="progress" style={{ height: '6px', backgroundColor: "rgba(255, 255, 255, 0.1)" }}>
            <motion.div 
              className="progress-bar"
              style={{ 
                background: "linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)",
                boxShadow: "0 0 10px rgba(106, 17, 203, 0.5)"
              }}
              initial={{ width: "0%" }}
              animate={{ width: `${(currentStep / 3) * 100}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
          
          <div className="d-flex gap-2 mt-3">
            {[1, 2, 3].map(step => (
              <motion.div
                key={step}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`rounded-circle d-flex align-items-center justify-content-center ${currentStep >= step ? 'bg-primary' : 'bg-dark'}`}
                style={{ 
                  width: '32px', 
                  height: '32px', 
                  fontSize: '14px',
                  color: currentStep >= step ? 'white' : 'rgba(255, 255, 255, 0.5)',
                  border: currentStep >= step ? 'none' : '1px solid rgba(255, 255, 255, 0.2)'
                }}
              >
                {step}
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="p-4"
          style={{ 
            background: "rgba(40, 40, 40, 0.6)",
            backdropFilter: "blur(10px)"
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {message && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`alert d-flex align-items-center ${message.type === "success" ? "alert-success" : "alert-danger"}`}
            >
              <span className="me-2">{message.icon}</span>
              {message.text}
            </motion.div>
          )}

          <form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className={`mb-4 ${errors.titre ? 'was-validated' : ''}`}>
                    <label className="form-label text-white">Titre du projet</label>
                    <div className="input-group">
                      <span className="input-group-text bg-dark text-white border-dark">
                        {Icons.title}
                      </span>
                      <input
                        type="text"
                        className={`form-control bg-dark text-white border-dark ${errors.titre ? 'is-invalid' : ''}`}
                        name="titre"
                        value={formData.titre}
                        onChange={handleChange}
                        placeholder="Nommez votre projet"
                        required
                        style={{ 
                          boxShadow: errors.titre ? '0 0 0 2px rgba(220, 53, 69, 0.5)' : 'none'
                        }}
                      />
                      {errors.titre && (
                        <div className="invalid-feedback">
                          {errors.titre}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className={`mb-4 ${errors.description ? 'was-validated' : ''}`}>
                    <label className="form-label text-white">Description</label>
                    <div className="input-group">
                      <span className="input-group-text bg-dark text-white border-dark">
                        {Icons.description}
                      </span>
                      <textarea
                        className={`form-control bg-dark text-white border-dark ${errors.description ? 'is-invalid' : ''}`}
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Décrivez votre projet en détail..."
                        rows={5}
                        required
                        style={{ 
                          boxShadow: errors.description ? '0 0 0 2px rgba(220, 53, 69, 0.5)' : 'none'
                        }}
                      />
                      {errors.description && (
                        <div className="invalid-feedback">
                          {errors.description}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className={`mb-4 ${errors.budget ? 'was-validated' : ''}`}>
                    <label className="form-label text-white">Budget (€)</label>
                    <div className="input-group">
                      <span className="input-group-text bg-dark text-white border-dark">€</span>
                      <input
                        type="number"
                        className={`form-control bg-dark text-white border-dark ${errors.budget ? 'is-invalid' : ''}`}
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        placeholder="0.00"
                        min="0"
                        step="0.01"
                        required
                        style={{ 
                          boxShadow: errors.budget ? '0 0 0 2px rgba(220, 53, 69, 0.5)' : 'none'
                        }}
                      />
                      {errors.budget && (
                        <div className="invalid-feedback">
                          {errors.budget}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className={`mb-4 ${errors.date_limite ? 'was-validated' : ''}`}>
                    <label className="form-label text-white">Date limite</label>
                    <div className="input-group">
                      <span className="input-group-text bg-dark text-white border-dark">
                        {Icons.calendar}
                      </span>
                      <input
                        type="date"
                        className={`form-control bg-dark text-white border-dark ${errors.date_limite ? 'is-invalid' : ''}`}
                        name="date_limite"
                        value={formData.date_limite}
                        onChange={handleChange}
                        style={{ 
                          boxShadow: errors.date_limite ? '0 0 0 2px rgba(220, 53, 69, 0.5)' : 'none'
                        }}
                      />
                      {errors.date_limite && (
                        <div className="invalid-feedback">
                          {errors.date_limite}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="d-flex justify-content-between mt-4">
              {currentStep > 1 && (
                <motion.button
                  type="button"
                  onClick={prevStep}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn btn-outline-light"
                >
                  {Icons.arrowLeft} Précédent
                </motion.button>
              )}
              
              {currentStep < 3 ? (
                <motion.button
                  type="button"
                  onClick={nextStep}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn btn-primary ms-auto"
                  style={{
                    background: "linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)",
                    border: "none",
                    boxShadow: "0 4px 15px rgba(37, 117, 252, 0.3)"
                  }}
                >
                  Suivant {Icons.arrowRight}
                </motion.button>
              ) : (
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
                  className="btn btn-primary ms-auto"
                  style={{ 
                    opacity: isSubmitting ? 0.7 : 1,
                    background: "linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)",
                    border: "none",
                    boxShadow: "0 4px 15px rgba(37, 117, 252, 0.3)"
                  }}
                >
                  {isSubmitting ? (
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  ) : null}
                  {isSubmitting ? "Envoi en cours..." : "Créer le projet"}
                </motion.button>
              )}
            </div>
          </form>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default CreerProjet;