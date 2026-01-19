import React, { useState, useContext } from 'react';
import { TextField, Button, Box, Typography } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import axios from '../api/api'; 
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const MotionBox = motion(Box);
const MotionButton = motion(Button);
const MotionTextField = motion(TextField);


const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const { login } = useContext(AuthContext);

  const handleLogin = async () => {
    setIsLoading(true);
    try {
      const response = await axios.post('/api/login/', { email, password }, { withCredentials: true });
      console.log('Réponse API:', response.data);

      const { type_utilisateur, token } = response.data;
      const userData = { email };

      login(userData, token, type_utilisateur);

      // Animation de succès avant redirection
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (type_utilisateur === 'freelancer') {
        navigate('/dashboard/freelancer');
      } else if (type_utilisateur === 'client') {
        navigate('/dashboard/client');
      } else if (type_utilisateur === 'administrateur') {
        navigate('/dashboard/admin');
      } else {
        alert("Type d'utilisateur inconnu.");
      }
    } catch (error) {
      console.error('Erreur lors de la connexion:', error.response || error.message);
      // Animation d'erreur
      setIsLoading(false);
      alert('Erreur de connexion. Vérifiez vos identifiants.');
    }
  };

  return (
    <MotionBox
      sx={{
        p: 4,
        maxWidth: 400,
        margin: '50px auto',
        borderRadius: 3,
        boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
        backgroundColor: '#fff',
        position: 'relative',
        overflow: 'hidden',
      }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {/* Animation de fond */}
      <MotionBox
        initial={{ scale: 1 }}
        animate={{ scale: 1.1 }}
        transition={{
          duration: 10,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'linear'
        }}
        sx={{
          position: 'absolute',
          top: -50,
          left: -50,
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(216,27,96,0.1) 0%, rgba(216,27,96,0) 70%)',
          zIndex: 0,
        }}
      />
      
      <MotionBox
        initial={{ scale: 1 }}
        animate={{ scale: 1.2 }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'linear',
          delay: 1
        }}
        sx={{
          position: 'absolute',
          bottom: -50,
          right: -50,
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(216,27,96,0.1) 0%, rgba(216,27,96,0) 70%)',
          zIndex: 0,
        }}
      />

      <Box position="relative" zIndex={1}>
        <Typography 
          variant="h4" 
          gutterBottom 
          sx={{ 
            textAlign: 'center', 
            mb: 3, 
            color: '#d81b60',
            textShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Connexion
        </Typography>

        <AnimatePresence>
          <MotionTextField
            label="Email"
            fullWidth
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            key="email-field"
          />
        </AnimatePresence>

        <AnimatePresence>
          <MotionTextField
            label="Mot de passe"
            type="password"
            fullWidth
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            key="password-field"
          />
        </AnimatePresence>

        

        <AnimatePresence>
          <MotionButton
            variant="contained"
            fullWidth
            sx={{
              mt: 3,
              backgroundColor: '#d81b60',
              fontWeight: 'bold',
              fontSize: '1rem',
              ':hover': { backgroundColor: '#ad1457' },
            }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 4px 12px rgba(216, 27, 96, 0.3)'
            }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogin}
            initial={{ opacity: 0, y: 20 }}
            animate={{ 
              opacity: 1, 
              y: 0,
              transition: { delay: 0.6 }
            }}
            exit={{ opacity: 0 }}
            disabled={isLoading}
          >
            {isLoading ? (
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                style={{ display: 'inline-block' }}
              >
                ⏳
              </motion.span>
            ) : 'Se connecter'}
          </MotionButton>
        </AnimatePresence>
      </Box>
    </MotionBox>
  );
};

export default Login;