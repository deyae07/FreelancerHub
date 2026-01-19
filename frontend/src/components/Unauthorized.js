import React from 'react';
import { Typography, Box, Button } from '@mui/material';
import { Link } from 'react-router-dom';

const Unauthorized = () => {
  return (
    <Box sx={{ textAlign: 'center', mt: 10 }}>
      <Typography variant="h3" gutterBottom>
        403 - Accès non autorisé
      </Typography>
      <Typography variant="body1" sx={{ mb: 4 }}>
        Vous n'avez pas les permissions nécessaires pour accéder à cette page.
      </Typography>
      <Button variant="contained" component={Link} to="/">
        Retour à l'accueil
      </Button>
    </Box>
  );
};

export default Unauthorized;