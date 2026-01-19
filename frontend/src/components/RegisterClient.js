import React, { useState } from 'react';
import { TextField, Button, Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import axios from '../api/api';

const MotionBox = motion(Box);
const MotionButton = motion(Button);

const RegisterClient = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    password2: '',
    nom: '',
    prenom: '',
    entreprise: '',
    secteur_activite: '',
    budget: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {
    try {
      const response = await axios.post('/register/', {
        ...formData,
        type_utilisateur: 'client',
      });
      alert(response.data.message);
    } catch (error) {
      alert('Erreur lors de l\'inscription');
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
      <Typography variant="h4" gutterBottom sx={{ textAlign: 'center', mb: 3, color: '#00BFA6' }}>
        Inscription Client
      </Typography>

      <TextField
        label="Nom"
        name="nom"
        fullWidth
        margin="normal"
        value={formData.nom}
        onChange={handleChange}
      />
      <TextField
        label="Prénom"
        name="prenom"
        fullWidth
        margin="normal"
        value={formData.prenom}
        onChange={handleChange}
      />
      <TextField
        label="Email"
        name="email"
        fullWidth
        margin="normal"
        value={formData.email}
        onChange={handleChange}
      />
      <TextField
        label="Mot de passe"
        name="password"
        type="password"
        fullWidth
        margin="normal"
        value={formData.password}
        onChange={handleChange}
      />
      <TextField
        label="Confirmer le mot de passe"
        name="password2"
        type="password"
        fullWidth
        margin="normal"
        value={formData.password2}
        onChange={handleChange}
     />
      <TextField
        label="Entreprise"
        name="entreprise"
        fullWidth
        margin="normal"
        value={formData.entreprise}
        onChange={handleChange}
      />
      <TextField
        label="Secteur d'activité"
        name="secteur_activite"
        fullWidth
        margin="normal"
        value={formData.secteur_activite}
        onChange={handleChange}
      />
      <TextField
        label="Budget"
        name="budget"
        type="number"
        fullWidth
        margin="normal"
        value={formData.budget}
        onChange={handleChange}
      />

      <MotionButton
        variant="contained"
        fullWidth
        sx={{
          mt: 3,
          backgroundColor: '#00BFA6',
          fontWeight: 'bold',
          fontSize: '1rem',
          ':hover': { backgroundColor: '#009e8a' },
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

export default RegisterClient;