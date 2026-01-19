import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { deleteAccount, getProfile } from '../api/api';
import { 
  Typography, Box, Button, CircularProgress, Card, CardContent, 
  Grid, Avatar, Container
} from '@mui/material';
import { 
  Edit, Work, CalendarToday, Delete, Logout, Search,
  AccountCircle
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';

const MotionBox = motion(Box);
const MotionButton = motion(Button);

const FreelancerDashboard = () => {
  const { isLoggedIn, logout } = useContext(AuthContext);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }

    const fetchData = async () => {
      try {
        const data = await getProfile();
        setUserData(data);
      } catch (err) {
        console.error("Erreur lors du chargement du profil:", err);
        logout();
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [isLoggedIn, navigate, logout]);

  const handleDeleteAccount = async () => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer définitivement votre compte ?")) {
      try {
        await deleteAccount();
        logout();
        navigate('/');
      } catch (err) {
        console.error("Erreur lors de la suppression du compte:", err);
        alert("La suppression du compte a échoué");
      }
    }
  };

  if (loading) {
    return (
      <Box sx={{ 
        display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh',
        background: `linear-gradient(135deg, rgba(0,0,0,0.8), rgba(30,30,30,0.9))`
      }}>
        <CircularProgress size={60} sx={{ color: '#6C63FF' }} />
      </Box>
    );
  }

  const quickActions = [
    { label: 'Trouver projets', icon: <Search />, action: () => navigate('/freelancer/projets-disponibles'), color: '#6C63FF' },
    { label: 'Mes projets', icon: <Work />, action: () => navigate('/freelancer/mes-projets'), color: '#FF6B6B' },
    { label: 'Disponibilités', icon: <CalendarToday />, action: () => navigate('/freelancer/disponibilite'), color: '#43E97B' },
    { label: 'Mon profil', icon: <AccountCircle />, action: () => navigate('/modifier-profil'), color: '#00BFA6' },
    { label: 'Déconnexion', icon: <Logout />, action: logout, color: '#1a1a1a' }
  ];

  return (
    <Box sx={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, rgba(0,0,0,0.8), rgba(30,30,30,0.9))',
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
        {/* Profil Freelancer */}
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
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Avatar sx={{ 
                    width: 80, height: 80, mr: 3, 
                    background: 'linear-gradient(45deg, #6C63FF, #FF6B6B)', 
                    fontSize: '2rem', boxShadow: '0 8px 20px rgba(108, 99, 255, 0.5)'
                  }}>
                    {userData?.prenom?.charAt(0)}
                  </Avatar>
                  <Box>
                    <Typography variant="h4" fontWeight="bold" sx={{ 
                      color: '#1a1a1a', textShadow: '0 2px 10px rgba(0,0,0,0.1)' 
                    }}>
                      {userData?.prenom} {userData?.nom}
                    </Typography>
                    <Typography variant="subtitle1" sx={{ 
                      mt: 1, color: 'rgba(0,0,0,0.7)', fontWeight: 500,
                      background: 'linear-gradient(45deg, #6C63FF, #FF6B6B)',
                      WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
                    }}>
                      🚀 Freelancer Professionnel
                    </Typography>
                  </Box>
                </Box>
                <Button 
                  variant="outlined" 
                  startIcon={<Edit />}
                  onClick={() => navigate('/modifier-profil')}
                  sx={{
                    borderRadius: 3,
                    px: 3,
                    py: 1.5,
                    fontWeight: 600,
                    color: '#6C63FF',
                    borderColor: '#6C63FF',
                    '&:hover': {
                      backgroundColor: 'rgba(108, 99, 255, 0.1)',
                      borderColor: '#5a52d1'
                    }
                  }}
                >
                  Modifier profil
                </Button>
              </Box>
            </CardContent>
          </Card>
        </MotionBox>

        {/* Statistiques rapides */}
        <MotionBox
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          sx={{
            mb: 4,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 3,
            justifyContent: 'center'
          }}
        >
          {[
            { label: 'Projets actifs', value: '5', color: '#6C63FF' },
            { label: 'Contrats terminés', value: '12', color: '#FF6B6B' },
            { label: 'Revenus ce mois', value: '€2,450', color: '#43E97B' }
          ].map((stat, index) => (
            <Card key={index} sx={{
              flex: 1,
              minWidth: 200,
              maxWidth: 250,
              borderRadius: 3,
              background: `rgba(${index === 0 ? '108, 99, 255' : index === 1 ? '255, 107, 107' : index === 2 ? '79, 172, 254' : '67, 233, 123'}, 0.1)`,
              backdropFilter: 'blur(10px)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="body2" sx={{ color: stat.color, fontWeight: 600, mb: 1 }}>
                  {stat.label}
                </Typography>
                <Typography variant="h4" sx={{ color: '#1a1a1a', fontWeight: 'bold' }}>
                  {stat.value}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </MotionBox>

        {/* Actions rapides */}
        <Typography variant="h5" fontWeight="bold" sx={{ 
          mb: 4, color: 'white', textAlign: 'center', fontSize: '2rem',
          textShadow: '0 4px 20px rgba(0,0,0,0.3)'
        }}>
          ✨ Tableau de bord Freelancer
        </Typography>

        <Grid container spacing={3} justifyContent="center">
          {quickActions.map((action, index) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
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

        {/* Section informations */}
        <MotionBox
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          sx={{ 
            mt: 6, textAlign: 'center', p: 4,
            background: 'rgba(255, 255, 255, 0.95)', borderRadius: 3,
            backdropFilter: 'blur(20px)', maxWidth: 800, mx: 'auto',
            boxShadow: '0 15px 35px rgba(0, 0, 0, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}
        >
          <Typography variant="h6" sx={{ mb: 2, color: '#1a1a1a', fontWeight: 'bold' }}>
            🎯 Gestion de votre activité freelance
          </Typography>
          <Typography variant="body1" color="rgba(0,0,0,0.7)" sx={{ mb: 3 }}>
            Trouvez de nouveaux projets, gérez vos contrats en cours, planifiez vos disponibilités et suivez vos paiements.
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            {['🔒 Sécurisé', '⚡ Rapide', '💼 Professionnel', '💰 Transparent'].map((text) => (
              <Box key={text} sx={{
                px: 2, py: 1, borderRadius: 2, 
                background: 'linear-gradient(45deg, #6C63FF, #FF6B6B)',
                color: 'white', fontSize: '0.9rem', fontWeight: 'medium'
              }}>
                {text}
              </Box>
            ))}
          </Box>
        </MotionBox>

        {/* Section suppression compte */}
        <MotionBox
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          sx={{ 
            mt: 4, textAlign: 'center', p: 3,
            background: 'rgba(255, 255, 255, 0.95)', borderRadius: 3,
            backdropFilter: 'blur(20px)', maxWidth: 500, mx: 'auto',
            boxShadow: '0 15px 35px rgba(255, 0, 0, 0.1)',
            border: '1px solid rgba(255, 0, 0, 0.2)'
          }}
        >
          <Typography variant="body1" color="rgba(0,0,0,0.7)" sx={{ mb: 2 }}>
            🔐 Zone de gestion du compte
          </Typography>
          <Button
            variant="outlined" color="error" startIcon={<Delete />}
            onClick={handleDeleteAccount}
            sx={{
              borderRadius: 3, px: 4, py: 1.5, fontWeight: 600,
              '&:hover': { backgroundColor: 'rgba(255, 0, 0, 0.1)' }
            }}
          >
            Supprimer mon compte
          </Button>
        </MotionBox>
      </Container>
    </Box>
  );
};

export default FreelancerDashboard;