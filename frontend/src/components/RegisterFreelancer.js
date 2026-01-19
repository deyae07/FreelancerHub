import React, { useState } from 'react';
import { TextField, Button, Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import axios from '../api/api';
import { useNavigate } from 'react-router-dom';

const MotionBox = motion(Box);
const MotionButton = motion(Button);

const RegisterFreelancer = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    password2: '',
    nom: '',
    prenom: '',
    competence: '',
    tarif_horaire: '',
    portfolio: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const isValidURL = (url) => {
    const pattern = new RegExp('^(https?:\\/\\/)?' +
      '((([a-zA-Z0-9\\-]+\\.)+[a-zA-Z]{2,})|' +
      '((\\d{1,3}\\.){3}\\d{1,3}))' +
      '(\\:\\d+)?(\\/[-a-zA-Z0-9%_.~+]*)*' +
      '(\\?[;&a-zA-Z0-9%_.~+=-]*)?' +
      '(\\#[-a-zA-Z0-9_]*)?$', 'i');
    return !!pattern.test(url);
  };

  const handleRegister = async () => {
    if (formData.password !== formData.password2) {
      alert('Les mots de passe ne correspondent pas.');
      return;
    }

    if (!isValidURL(formData.portfolio)) {
      alert('Veuillez entrer une URL valide pour le portfolio.');
      return;
    }

    try {
      const response = await axios.post('/register/', {
        ...formData,
        type_utilisateur: 'freelancer',
      });

      alert(response.data.message);
      
      // Stocker les données utiles dans localStorage (optionnel)
      localStorage.setItem('user', JSON.stringify({
        email: formData.email,
        nom: formData.nom,
        prenom: formData.prenom,
        type_utilisateur: 'freelancer'
      }));

      // Rediriger vers le dashboard
      console.log('Inscription réussie, redirection...');
      navigate('/dashboard/freelancer');
    } catch (error) {
      const errors = error.response?.data?.errors || error.response?.data?.error || 'Erreur lors de l\'inscription';
      alert(JSON.stringify(errors));
    }
  };

  return (
    <MotionBox
      sx={{
        p: 4,
        maxWidth: 500,
        margin: '50px auto',
        borderRadius: 3,
        boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
        backgroundColor: '#fff',
      }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <Typography variant="h4" gutterBottom sx={{ textAlign: 'center', mb: 3, color: '#6C63FF' }}>
        Inscription Freelancer
      </Typography>

      <TextField label="Nom" name="nom" fullWidth margin="normal" value={formData.nom} onChange={handleChange} />
      <TextField label="Prénom" name="prenom" fullWidth margin="normal" value={formData.prenom} onChange={handleChange} />
      <TextField label="Email" name="email" fullWidth margin="normal" value={formData.email} onChange={handleChange} />
      <TextField label="Mot de passe" name="password" type="password" fullWidth margin="normal" value={formData.password} onChange={handleChange} />
      <TextField label="Confirmer le mot de passe" name="password2" type="password" fullWidth margin="normal" value={formData.password2} onChange={handleChange} />
      <TextField label="Compétences" name="competence" fullWidth margin="normal" value={formData.competence} onChange={handleChange} />
      <TextField label="Tarif horaire" name="tarif_horaire" type="number" fullWidth margin="normal" value={formData.tarif_horaire} onChange={handleChange} />
      <TextField label="Portfolio (URL)" name="portfolio" fullWidth margin="normal" value={formData.portfolio} onChange={handleChange} />

      <MotionButton
        variant="contained"
        fullWidth
        sx={{
          mt: 3,
          backgroundColor: '#6C63FF',
          fontWeight: 'bold',
          fontSize: '1rem',
          ':hover': { backgroundColor: '#5a52d1' },
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleRegister}
      >
        S'inscrire
      </MotionButton>
    </MotionBox>
  );
};

export default RegisterFreelancer;
