import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../api/api';
import {
  Typography, Box, Button, CircularProgress, Container, Card,
  CardContent, Grid, Avatar
} from '@mui/material';
import {
  AddCircle, Delete, RateReview, Timeline, Person
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import Navbar from './Navbar';

const MotionBox = motion(Box);
const MotionButton = motion(Button);

const ClientDashboard = () => {
  const [clientData, setClientData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchClientData = async () => {
      try {
        const res = await axios.get('/api/profil/');
        setClientData(res.data);
      } catch (err) {
        console.error('Erreur chargement profil :', err);
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };
    fetchClientData();
  }, [navigate]);

  if (loading) {
    return (
      <Box sx={{
        display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh',
        background: `linear-gradient(135deg, rgba(0,0,0,0.8), rgba(30,30,30,0.9)), 
                     url('https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')`
      }}>
        <CircularProgress size={60} sx={{ color: '#6C63FF' }} />
      </Box>
    );
  }

  const quickActions = [
    { label: 'Créer un projet', icon: <AddCircle />, action: () => navigate('/client/creer-projet'), color: '#1a1a1a' },
    { label: 'Supprimer projet', icon: <Delete />, action: () => navigate('/client/supprimer-projet'), color: '#1a1a1a' },
    { label: 'Évaluer freelancer', icon: <RateReview />, action: () => navigate('/client/evaluer-freelancer'), color: '#1a1a1a' },
    { label: 'Suivi avancement', icon: <Timeline />, action: () => navigate('/client/suivre-avancement'), color: '#1a1a1a' },
    { label: 'Modifier profil', icon: <Person />, action: () => navigate('/modifier-profil'), color: '#1a1a1a' }
  ];

  return (
    <Box sx={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg,rgba(0,0,0,0.8), rgba(30,30,30,0.9))',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Particules animées */}
      {[...Array(12)].map((_, i) => (
        <Box key={i} sx={{
          position: 'absolute', width: `${Math.random() * 4 + 2}px`, height: `${Math.random() * 4 + 2}px`,
          backgroundColor: 'rgba(108, 99, 255, 0.6)', borderRadius: '50%',
          left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`,
          animation: `float 3s ease-in-out infinite`, animationDelay: `${Math.random() * 2}s`,
          pointerEvents: 'none',
          '@keyframes float': {
            '0%, 100%': { transform: 'translateY(0px)', opacity: 0.3 },
            '50%': { transform: 'translateY(-30px)', opacity: 0.8 }
          }
        }} />
      ))}

      <Navbar />
      <Container maxWidth="xl" sx={{ py: 4, position: 'relative', zIndex: 1 }}>
        {/* Profil Client */}
        <MotionBox
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Card sx={{
            mb: 4, borderRadius: 4,
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Avatar sx={{
                  width: 80, height: 80, mr: 3,
                  background: 'linear-gradient(45deg, #6C63FF, #FF6B6B)',
                  fontSize: '2rem', boxShadow: '0 8px 20px rgba(108, 99, 255, 0.5)'
                }}>
                  {clientData?.prenom?.charAt(0)}
                </Avatar>
                <Box>
                  <Typography variant="h4" fontWeight="bold" sx={{
                    color: '#1a1a1a', textShadow: '0 2px 10px rgba(0,0,0,0.1)'
                  }}>
                    {clientData?.prenom} {clientData?.nom}
                  </Typography>
                  <Typography variant="subtitle1" sx={{
                    mt: 1, color: 'rgba(0,0,0,0.7)', fontWeight: 500,
                    background: 'linear-gradient(45deg, #6C63FF, #FF6B6B)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
                  }}>
                    🏢 Espace Client Professionnel
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </MotionBox>

        {/* Actions rapides */}
        <Typography variant="h5" fontWeight="bold" sx={{
          mb: 4, color: 'white', textAlign: 'center', fontSize: '2rem',
          textShadow: '0 4px 20px rgba(0,0,0,0.3)'
        }}>
             Gestion de Projets
        </Typography>

        <Grid container spacing={3} justifyContent="center">
          {quickActions.map((action, index) => (
            <Grid item xs={12} sm={6} md={4} lg={2.4} key={index}>
              <MotionBox
                whileHover={{ y: -8, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <MotionButton
                  fullWidth variant="contained" startIcon={action.icon}
                  onClick={action.action}
                  sx={{
                    minHeight: 120, flexDirection: 'column', p: 3, borderRadius: 3,
                    textTransform: 'none', fontSize: '1rem', fontWeight: 600,
                    background: 'rgba(255, 255, 255, 0.95)', color: action.color,
                    backdropFilter: 'blur(20px)',
                    boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    '&:hover': {
                      background: 'rgba(255, 255, 255, 1)',
                      boxShadow: '0 20px 50px rgba(0,0,0,0.2)',
                      transform: 'translateY(-4px)'
                    },
                    '& .MuiButton-startIcon': { fontSize: '2rem', mb: 1 }
                  }}
                >
                  {action.label}
                </MotionButton>
              </MotionBox>
            </Grid>
          ))}
        </Grid>

        {/* Section informations supplémentaires */}
        <MotionBox
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          sx={{
            mt: 10, textAlign: 'center', p: 5,
            background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
            borderRadius: 4,
            boxShadow: '0 30px 60px rgba(0, 0, 0, 0.15)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            maxWidth: 800, mx: 'auto'
          }}
        >
          <Typography variant="h4" sx={{
            fontWeight: 700, mb: 3,
            color: '#2c3e50',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1
          }}>
            <Timeline sx={{ color: '#6C63FF', fontSize: '2rem' }} />
            Tableau de bord Client
          </Typography>

          <Typography variant="body1" sx={{
            color: '#34495e', fontSize: '1.1rem', mb: 4
          }}>
            Bienvenue sur votre espace professionnel. Vous pouvez créer, suivre et gérer vos projets, évaluer les freelancers et superviser leur avancement avec efficacité.
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            {[
              { icon: '🔒', text: 'Sécurité garantie' },
              { icon: '⚡', text: 'Performances optimales' },
              { icon: '🎯', text: 'Gestion ciblée' },
              { icon: '📊', text: 'Suivi analytique' }
            ].map((item) => (
              <Box key={item.text} sx={{
                px: 3, py: 1.5, borderRadius: 2,
                background: 'linear-gradient(45deg, #6C63FF, #2196f3)',
                color: 'white', fontSize: '0.95rem', fontWeight: 600,
                display: 'flex', alignItems: 'center', gap: 1,
                boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
              }}>
                {item.icon} {item.text}
              </Box>
            ))}
          </Box>
        </MotionBox>
      </Container>
    </Box>
  );
};

export default ClientDashboard;
