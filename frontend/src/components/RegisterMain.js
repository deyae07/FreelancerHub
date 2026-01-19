import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const MotionBox = motion(Box);
const MotionButton = motion(Button);

const RegisterMain = () => {
  const navigate = useNavigate();

  return (
    <MotionBox
      sx={{
        p: 4,
        maxWidth: 500,
        margin: '50px auto',
        borderRadius: 3,
        boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
        backgroundColor: '#fff',
        textAlign: 'center',
      }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <Typography variant="h4" gutterBottom sx={{ mb: 3, color: '#6C63FF' }}>
        Choisissez votre type d'inscription
      </Typography>

      <MotionButton
        variant="contained"
        fullWidth
        sx={{
          mt: 2,
          backgroundColor: '#6C63FF',
          fontWeight: 'bold',
          fontSize: '1rem',
          ':hover': { backgroundColor: '#5a52d1' },
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate('/register/freelancer')}
      >
        Inscription Freelencer
      </MotionButton>

      <MotionButton
        variant="contained"
        fullWidth
        sx={{
          mt: 2,
          backgroundColor: '#00BFA6',
          fontWeight: 'bold',
          fontSize: '1rem',
          ':hover': { backgroundColor: '#009e8a' },
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate('/register/client')}
      >
        Inscription Client
      </MotionButton>

      <MotionButton
        variant="contained"
        fullWidth
        sx={{
          mt: 2,
          backgroundColor: '#FF4081',
          fontWeight: 'bold',
          fontSize: '1rem',
          ':hover': { backgroundColor: '#e0356e' },
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate('/register/admin')}
      >
        Inscription Administrateur
      </MotionButton>
    </MotionBox>
  );
};

export default RegisterMain;