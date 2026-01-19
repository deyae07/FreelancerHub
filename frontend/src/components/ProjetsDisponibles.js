import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Box,
  CircularProgress,
  Snackbar,
  Alert
} from '@mui/material';
import { CalendarToday, Euro, Send, Check } from '@mui/icons-material';
import { motion } from 'framer-motion';

function getCookie(name) {
  let cookieValue = null;
  if (document.cookie && document.cookie !== '') {
    const cookies = document.cookie.split(';');
    for (let cookie of cookies) {
      cookie = cookie.trim();
      if (cookie.startsWith(name + '=')) {
        cookieValue = decodeURIComponent(cookie.slice(name.length + 1));
        break;
      }
    }
  }
  return cookieValue;
}

const ProjetsDisponibles = () => {
  const [projets, setProjets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');
  const [appliedProjects, setAppliedProjects] = useState([]);

  const csrftoken = getCookie('csrftoken');

  useEffect(() => {
    const fetchProjets = async () => {
      try {
        const res = await fetch('http://localhost:8000/api/consulter-projets/', {
          credentials: 'include',
        });
        const data = await res.json();
        setProjets(data.projets_disponibles || []);
      } catch (err) {
        setSnackbarMessage("Erreur lors du chargement des projets.");
        setSnackbarSeverity('error');
        setSnackbarOpen(true);
      } finally {
        setLoading(false);
      }
    };

    fetchProjets();
  }, []);

  const postuler = async (id) => {
    try {
      const res = await fetch(`http://localhost:8000/api/postuler-projet/${id}/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': csrftoken,
        },
        credentials: 'include',
      });
      const data = await res.json();

      if (res.ok) {
        setSnackbarMessage(data.message || "Votre candidature a été envoyée avec succès!");
        setSnackbarSeverity('success');
        setAppliedProjects([...appliedProjects, id]);
      } else {
        setSnackbarMessage(data.error || "Erreur lors de la postulation.");
        setSnackbarSeverity('error');
      }
    } catch (err) {
      setSnackbarMessage("Erreur réseau.");
      setSnackbarSeverity('error');
    } finally {
      setSnackbarOpen(true);
    }
  };

  const handleCloseSnackbar = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setSnackbarOpen(false);
  };

  if (loading) {
    return (
      <Box sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <CircularProgress size={60} sx={{ color: '#fff' }} />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        minHeight: '100vh',
        py: 6
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="h4"
          gutterBottom
          sx={{
            mb: 4,
            fontWeight: 'bold',
            color: '#fff',
            textAlign: 'center'
          }}
        >
          Projets Disponibles
        </Typography>

        {projets.length === 0 ? (
          <Typography variant="body1" sx={{ textAlign: 'center', mt: 4, color: '#fff' }}>
            Aucun projet disponible pour le moment.
          </Typography>
        ) : (
          <Grid container spacing={4}>
            {projets.map((projet) => (
              <Grid item xs={12} md={6} lg={4} key={projet.id}>
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card sx={{
                    height: '100%',
                    backdropFilter: 'blur(10px)',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    color: '#fff',
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: 4,
                    boxShadow: 3,
                    overflow: 'hidden'
                  }}>
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Typography variant="h5" gutterBottom sx={{ color: '#fff' }}>
                        {projet.titre}
                      </Typography>

                      <Typography variant="body1" sx={{ mb: 2, color: '#e0e0e0' }}>
                        {projet.description}
                      </Typography>

                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <Euro sx={{ mr: 1, color: '#ffd700' }} />
                        <Typography variant="body2" sx={{ color: '#fff' }}>
                          Budget: {projet.budget} €
                        </Typography>
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <CalendarToday sx={{ mr: 1, color: '#ffb6c1' }} />
                        <Typography variant="body2" sx={{ color: '#fff' }}>
                          Date limite: {projet.date_limite || "Non spécifiée"}
                        </Typography>
                      </Box>
                    </CardContent>

                    <Box sx={{ p: 2, display: 'flex', justifyContent: 'center' }}>
                      <Button
                        variant="contained"
                        disabled={appliedProjects.includes(projet.id)}
                        onClick={() => postuler(projet.id)}
                        sx={{
                          borderRadius: 3,
                          px: 4,
                          backgroundColor: appliedProjects.includes(projet.id)
                            ? '#aaa'
                            : '#ffd700',
                          color: '#333',
                          fontWeight: 'bold',
                          '&:hover': {
                            backgroundColor: '#ffcc00'
                          }
                        }}
                        startIcon={appliedProjects.includes(projet.id) ? <Check /> : <Send />}
                      >
                        {appliedProjects.includes(projet.id) ? 'Candidature envoyée' : 'Postuler'}
                      </Button>
                    </Box>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        )}

        <Snackbar
          open={snackbarOpen}
          autoHideDuration={6000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        >
          <Alert onClose={handleCloseSnackbar} severity={snackbarSeverity} sx={{ width: '100%' }}>
            {snackbarMessage}
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
};

export default ProjetsDisponibles;
