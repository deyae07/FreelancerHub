import React, { useState, useEffect } from 'react';
import api from '../api/api';
import { TextField, Button, Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const MotionBox = motion(Box);

const ModifierProfil = () => {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    competence: '',
    tarif_horaire: '',
    portfolio: '',
    entreprise: '',
    secteur_activite: '',
  });
  const [typeUtilisateur, setTypeUtilisateur] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/api/profil/')
      .then(response => {
        setFormData(response.data);
        setTypeUtilisateur(response.data.type_utilisateur);
      })
      .catch(error => {
        console.error('Erreur lors du chargement du profil :', error);
        alert('Vous devez être connecté pour accéder à cette page.');
        navigate('/login');
      });
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    api.post('/api/profile/update/', formData)
      .then(response => {
        alert(response.data.message);
        navigate('/dashboard/freelancer');
      })
      .catch(error => {
        console.error('Erreur lors de la mise à jour du profil :', error);
        alert('Erreur lors de la mise à jour du profil. Veuillez réessayer.');
      });
  };

  return (
    <MotionBox
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      sx={{
        maxWidth: 600,
        margin: '40px auto',
        padding: 4,
        borderRadius: 3,
        boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
        backgroundColor: '#ffffff',
        textAlign: 'center',
        fontFamily: "'Poppins', sans-serif",
        border: '1px solid #e0e0e0',
        position: 'relative',
        overflow: 'hidden',
        '&:before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '6px',
          background: 'linear-gradient(90deg, #6a1b9a, #9c27b0)',
        }
      }}
    >
      <Typography 
        variant="h4" 
        gutterBottom 
        sx={{ 
          color: '#333',
          fontWeight: 600,
          marginBottom: 4,
          position: 'relative',
          '&:after': {
            content: '""',
            display: 'block',
            width: '60px',
            height: '4px',
            background: 'linear-gradient(90deg, #6a1b9a, #9c27b0)',
            margin: '10px auto 0',
            borderRadius: '2px'
          }
        }}
      >
        Modifier votre profil
      </Typography>
      
      <form onSubmit={handleSubmit}>
        <TextField 
          label="Nom" 
          name="nom" 
          value={formData.nom} 
          onChange={handleChange} 
          fullWidth 
          margin="normal" 
          sx={{
            '& .MuiOutlinedInput-root': {
              '& fieldset': {
                borderColor: '#e0e0e0',
              },
              '&:hover fieldset': {
                borderColor: '#9c27b0',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#6a1b9a',
              },
            }
          }}
        />
        
        <TextField 
          label="Prénom" 
          name="prenom" 
          value={formData.prenom} 
          onChange={handleChange} 
          fullWidth 
          margin="normal" 
          sx={{
            '& .MuiOutlinedInput-root': {
              '& fieldset': {
                borderColor: '#e0e0e0',
              },
              '&:hover fieldset': {
                borderColor: '#9c27b0',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#6a1b9a',
              },
            }
          }}
        />

        {typeUtilisateur === 'freelancer' && (
          <>
            <TextField 
              label="Compétence" 
              name="competence" 
              value={formData.competence || ''} 
              onChange={handleChange} 
              fullWidth 
              margin="normal" 
            />
            <TextField 
              label="Tarif horaire" 
              name="tarif_horaire" 
              type="number" 
              value={formData.tarif_horaire} 
              onChange={handleChange} 
              fullWidth 
              margin="normal" 
              InputProps={{
                startAdornment: (
                  <Typography sx={{ mr: 1, color: 'text.secondary' }}>€</Typography>
                ),
              }}
            />
            <TextField 
              label="Portfolio (URL)" 
              name="portfolio" 
              value={formData.portfolio} 
              onChange={handleChange} 
              fullWidth 
              margin="normal" 
            />
          </>
        )}

        {typeUtilisateur === 'client' && (
          <>
            <TextField 
              label="Entreprise" 
              name="entreprise" 
              value={formData.entreprise} 
              onChange={handleChange} 
              fullWidth 
              margin="normal" 
            />
            <TextField 
              label="Secteur d'activité" 
              name="secteur_activite" 
              value={formData.secteur_activite} 
              onChange={handleChange} 
              fullWidth 
              margin="normal" 
            />
          </>
        )}

        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          mt: 4,
          gap: 2 
        }}>
          <Button 
            variant="contained" 
            sx={{
              flex: 1,
              py: 1.5,
              background: 'linear-gradient(135deg, #6a1b9a, #9c27b0)',
              '&:hover': {
                background: 'linear-gradient(135deg, #7b1fa2, #ab47bc)',
                boxShadow: '0 4px 12px rgba(156, 39, 176, 0.3)'
              },
              fontWeight: 600,
              letterSpacing: 0.5,
              boxShadow: 'none',
              textTransform: 'none'
            }}
            type="submit"
          >
            Enregistrer
          </Button>
          
          <Button 
            variant="outlined" 
            sx={{
              flex: 1,
              py: 1.5,
              borderColor: '#e0e0e0',
              color: '#333',
              '&:hover': {
                borderColor: '#bdbdbd',
                backgroundColor: 'rgba(0, 0, 0, 0.04)'
              },
              fontWeight: 600,
              letterSpacing: 0.5,
              textTransform: 'none'
            }}
            onClick={() => navigate('/dashboard/freelancer')}
          >
            Annuler
          </Button>
        </Box>
      </form>
    </MotionBox>
  );
};

export default ModifierProfil;