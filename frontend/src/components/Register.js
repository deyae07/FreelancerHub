import React, { useState } from 'react';
import {
   Box, Typography, 
  Container, Card, CardContent
} from '@mui/material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const MotionBox = motion(Box);
const MotionCard = motion(Card);

const Register = () => {
  const navigate = useNavigate();
  const [registerType, setRegisterType] = useState(null); // null, 'freelancer' ou 'client'

  const handleTypeSelection = (type) => {
    setRegisterType(type);
  };

  if (registerType === 'freelancer') {
    navigate('/register/freelancer');
    return null;
  }

  if (registerType === 'client') {
    navigate('/register/client');
    return null;
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: `linear-gradient(135deg, rgba(0,0,0,0.8), rgba(30,30,30,0.9)), 
                     url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        py: 4,
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Particules animées */}
      {[...Array(15)].map((_, i) => (
        <Box
          key={i}
          sx={{
            position: 'absolute',
            width: `${Math.random() * 4 + 2}px`,
            height: `${Math.random() * 4 + 2}px`,
            backgroundColor: 'rgba(108, 99, 255, 0.6)',
            borderRadius: '50%',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `float 3s ease-in-out infinite`,
            animationDelay: `${Math.random() * 2}s`,
            pointerEvents: 'none',
            '@keyframes float': {
              '0%, 100%': { transform: 'translateY(0px)', opacity: 0.3 },
              '50%': { transform: 'translateY(-30px)', opacity: 0.8 }
            }
          }}
        />
      ))}

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', lg: 'row' },
            alignItems: 'center',
            justifyContent: 'center',
            gap: 4
          }}
        >
          {/* Section gauche */}
          <MotionBox
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            sx={{
              flex: 1,
              textAlign: 'center',
              color: 'white'
            }}
          >
            <motion.img
              src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
              alt="Team collaboration"
              style={{
                width: '100%',
                maxWidth: 400,
                height: 250,
                objectFit: 'cover',
                borderRadius: 20,
                marginBottom: 20
              }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            />
            
            <Typography 
              variant="h3" 
              sx={{ 
                fontWeight: 'bold', 
                mb: 2,
                background: 'linear-gradient(45deg, #6C63FF, #FF6B6B)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent'
              }}
            >
              Rejoignez-nous
            </Typography>
            
            <Typography variant="h6" sx={{ opacity: 0.9, mb: 3 }}>
              Choisissez votre profil pour commencer
            </Typography>

            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
              {[
                'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
                'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
                'https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'
              ].map((src, index) => (
                <motion.img
                  key={index}
                  src={src}
                  alt={`Feature ${index}`}
                  style={{
                    width: 60,
                    height: 60,
                    objectFit: 'cover',
                    borderRadius: '50%',
                    border: '3px solid rgba(108, 99, 255, 0.5)'
                  }}
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                />
              ))}
            </Box>
          </MotionBox>

          {/* Section droite - Choix d'inscription */}
          <MotionBox
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            sx={{ flex: 1, maxWidth: 500 }}
          >
            <Typography 
              variant="h4" 
              sx={{ 
                textAlign: 'center', 
                fontWeight: 'bold',
                color: 'white',
                mb: 3
              }}
            >
              Choisissez votre type de compte
            </Typography>

            <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', sm: 'row' } }}>
              {/* Carte Freelancer */}
              <MotionCard
                whileHover={{ y: -10 }}
                sx={{
                  flex: 1,
                  borderRadius: 3,
                  cursor: 'pointer',
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    boxShadow: '0 15px 30px rgba(108, 99, 255, 0.3)',
                    transform: 'translateY(-5px)'
                  }
                }}
                onClick={() => handleTypeSelection('freelancer')}
              >
                <CardContent sx={{ textAlign: 'center', p: 3 }}>
                  <Typography variant="h5" sx={{ mb: 2, color: '#6C63FF', fontWeight: 'bold' }}>
                    🚀 Freelancer
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
                    Je propose mes services et compétences
                  </Typography>
                  <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
                    <Typography variant="caption" sx={{ color: '#6C63FF', fontWeight: 'medium' }}>
                      Trouvez des projets passionnants
                    </Typography>
                  </Box>
                </CardContent>
              </MotionCard>

              {/* Carte Client */}
              <MotionCard
                whileHover={{ y: -10 }}
                sx={{
                  flex: 1,
                  borderRadius: 3,
                  cursor: 'pointer',
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    boxShadow: '0 15px 30px rgba(0, 191, 166, 0.3)',
                    transform: 'translateY(-5px)'
                  }
                }}
                onClick={() => handleTypeSelection('client')}
              >
                <CardContent sx={{ textAlign: 'center', p: 3 }}>
                  <Typography variant="h5" sx={{ mb: 2, color: '#00BFA6', fontWeight: 'bold' }}>
                    🏢 Client
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
                    Je cherche des talents pour mes projets
                  </Typography>
                  <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
                    <Typography variant="caption" sx={{ color: '#00BFA6', fontWeight: 'medium' }}>
                      Trouvez les meilleurs freelancers
                    </Typography>
                  </Box>
                </CardContent>
              </MotionCard>
            </Box>

            <Typography variant="body2" sx={{ textAlign: 'center', mt: 3, color: 'rgba(255,255,255,0.7)' }}>
              Vous pourrez compléter votre profil après l'inscription
            </Typography>
          </MotionBox>
        </Box>
      </Container>
    </Box>
  );
};

export default Register;