import React, { useEffect, useState, useContext } from 'react';
import {
  Button,
  Typography,
  Box,
  CircularProgress,
  Avatar
} from '@mui/material';
import { motion } from 'framer-motion';
import axios from '../api/api';
import { AuthContext } from '../context/AuthContext';

const MotionBox = motion(Box);

const ModifierDisponibilite = () => {
  const { isLoggedIn, role } = useContext(AuthContext);
  const [disponible, setDisponible] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!isLoggedIn || role !== 'freelancer') return;

    axios.get('/api/modifier_disponibilite/', { withCredentials: true })
      .then((res) => {
        setDisponible(res.data.disponibilite);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Erreur lors du chargement:', err);
        setLoading(false);
      });
  }, [isLoggedIn, role]);

  const handleToggleDisponibilite = () => {
    const nouvelleDisponibilite = !disponible;
    setSaving(true);

    axios.post('/api/modifier_disponibilite/', {
      disponibilite: nouvelleDisponibilite,
    }, {
      headers: { 'Content-Type': 'application/json' },
      withCredentials: true,
    })
      .then((res) => {
        setDisponible(nouvelleDisponibilite);
        setMessage(res.data.message);
        setSaving(false);
      })
      .catch((err) => {
        console.error('Erreur lors de la mise à jour:', err);
        setMessage("Erreur lors de la mise à jour.");
        setSaving(false);
      });
  };

  if (!isLoggedIn || role !== 'freelancer') {
    return <Typography variant="h6" sx={{ textAlign: 'center', mt: 5 }}>Accès refusé.</Typography>;
  }

  if (loading) {
    return (
      <Box sx={{ textAlign: 'center', mt: 10 }}>
        <CircularProgress color="secondary" />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #b39ddb 0%, #ce93d8 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2
      }}
    >
      <MotionBox
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        sx={{
          p: 4,
          width: '100%',
          maxWidth: 500,
          borderRadius: 4,
          boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
          backgroundColor: '#fff',
          textAlign: 'center',
          border: `2px solid ${disponible ? '#43a047' : '#e53935'}`
        }}
      >
        {/* Sticker illustrative */}
        <Avatar
          src={
            disponible
              ? "https://cdn-icons-png.flaticon.com/512/190/190411.png"
              : "https://cdn-icons-png.flaticon.com/512/5948/5948540.png"
          }
          alt="freelancer status"
          sx={{
            width: 90,
            height: 90,
            margin: '0 auto 20px',
            border: '3px solid #d81b60',
            backgroundColor: '#fff'
          }}
        />

        <Typography variant="h5" sx={{ mb: 2, color: '#d81b60' }}>
          Modifier votre disponibilité
        </Typography>

        <Typography variant="body1" sx={{ mb: 3, fontSize: '1.1rem' }}>
          Vous êtes actuellement :{' '}
          <strong style={{ color: disponible ? '#43a047' : '#e53935' }}>
            {disponible ? 'Disponible 🟢' : 'Non disponible 🔴'}
          </strong>
        </Typography>

        <Button
          variant="contained"
          sx={{
            backgroundColor: disponible ? '#e53935' : '#43a047',
            '&:hover': {
              backgroundColor: disponible ? '#c62828' : '#388e3c'
            },
            color: '#fff',
            px: 3,
            py: 1,
            fontSize: '1rem',
            borderRadius: '30px'
          }}
          onClick={handleToggleDisponibilite}
          disabled={saving}
        >
          {saving
            ? 'Enregistrement...'
            : disponible
              ? 'Me rendre indisponible'
              : 'Me rendre disponible'}
        </Button>

        {message && (
          <Typography sx={{ mt: 3, color: '#388e3c', fontWeight: 'bold' }}>
            {message}
          </Typography>
        )}
      </MotionBox>
    </Box>
  );
};

export default ModifierDisponibilite;
