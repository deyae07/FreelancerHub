import React, { useEffect, useState, useCallback } from 'react';
import {
  Box,
  Container,
  Card,
  CardContent,
  Typography,
  Button,
  CircularProgress,
  Alert,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  IconButton,
  Chip
} from '@mui/material';
import {
  Delete as DeleteIcon,
  FolderOff as FolderOffIcon,
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon,
  BusinessCenter as BusinessCenterIcon
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

function getCookie(name) {
  let cookieValue = null;
  if (document.cookie && document.cookie !== '') {
    const cookies = document.cookie.split(';');
    for (let cookie of cookies) {
      const cookieTrimmed = cookie.trim();
      if (cookieTrimmed.startsWith(name + '=')) {
        cookieValue = decodeURIComponent(cookieTrimmed.substring(name.length + 1));
        break;
      }
    }
  }
  return cookieValue;
}

const SupprimerProjet = () => {
  const [projets, setProjets] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [projetToDelete, setProjetToDelete] = useState(null);

  const chargerProjets = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:8000/api/mes-projets/', {
        method: 'GET',
        credentials: 'include',
      });

      if (response.status === 401) {
        setError('Vous devez être connecté pour voir vos projets.');
        setIsLoading(false);
        return;
      }

      if (!response.ok) {
        throw new Error('Erreur lors du chargement des projets.');
      }

      const data = await response.json();
      setProjets(data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError('Erreur réseau ou serveur.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleDeleteClick = (projet) => {
    setProjetToDelete(projet);
    setDeleteDialogOpen(true);
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setProjetToDelete(null);
  };

  const handleDeleteConfirm = async () => {
    if (!projetToDelete) return;

    try {
      const csrftoken = getCookie('csrftoken');

      const response = await fetch(`http://localhost:8000/projets/${projetToDelete.id}/supprimer/`, {
        method: 'DELETE',
        credentials: 'include',
        headers: {
          'X-CSRFToken': csrftoken,
        },
      });

      if (response.status === 401) {
        setError('Vous devez être connecté pour effectuer cette action.');
        return;
      }

      if (!response.ok) {
        throw new Error('Erreur lors de la suppression.');
      }

      const result = await response.json();
      setSuccessMessage(result.message);
      setTimeout(() => setSuccessMessage(null), 4000);
      chargerProjets();
    } catch (err) {
      console.error(err);
      setError('Erreur réseau ou serveur lors de la suppression.');
    } finally {
      setDeleteDialogOpen(false);
      setProjetToDelete(null);
    }
  };

  useEffect(() => {
    chargerProjets();
  }, [chargerProjets]);

  return (
    <Box sx={{ 
      background: 'linear-gradient(135deg, #121212 0%, #1a1a1a 50%, #121212 100%)',
      minHeight: '100vh',
      py: 4,
      position: 'relative',
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'radial-gradient(circle at 30% 80%, rgba(255,255,255,0.03) 0%, transparent 50%), radial-gradient(circle at 70% 20%, rgba(255,255,255,0.02) 0%, transparent 50%)',
        pointerEvents: 'none'
      }
    }}>
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card sx={{ 
            borderRadius: 2, 
            boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
            background: 'rgba(20, 20, 20, 0.9)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.08)',
            overflow: 'hidden'
          }}>
            {/* Header */}
            <Box sx={{ 
              background: 'linear-gradient(135deg, #1e1e1e 0%, #2a2a2a 100%)',
              p: 3,
              position: 'relative',
              '&::after': {
                content: '""',
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '1px',
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)'
              }
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <BusinessCenterIcon sx={{ fontSize: '2rem', color: '#ffffff' }} />
                <Typography variant="h4" fontWeight="bold" sx={{ 
                  color: 'white',
                  textShadow: '0 2px 5px rgba(0,0,0,0.5)'
                }}>
                  Gestion de mes projets
                </Typography>
              </Box>
            </Box>
            
            <CardContent sx={{ p: 3 }}>
              {isLoading ? (
                <Box sx={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  py: 8,
                  color: 'white'
                }}>
                  <CircularProgress size={60} sx={{ color: '#4a4a4a', mb: 3 }} />
                  <Typography variant="h6" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                    Chargement de vos projets...
                  </Typography>
                </Box>
              ) : (
                <>
                  <AnimatePresence>
                    {error && (
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Alert 
                          severity="error" 
                          icon={<WarningIcon />}
                          sx={{ 
                            mb: 3,
                            borderRadius: 1,
                            background: 'rgba(244, 67, 54, 0.1)',
                            border: '1px solid rgba(244, 67, 54, 0.2)',
                            color: '#ff6b6b',
                            '& .MuiAlert-icon': {
                              color: '#ff6b6b'
                            }
                          }}
                        >
                          {error}
                        </Alert>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  
                  <AnimatePresence>
                    {successMessage && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Alert 
                          severity="success" 
                          icon={<CheckCircleIcon />}
                          sx={{ 
                            mb: 3,
                            borderRadius: 1,
                            background: 'rgba(76, 175, 80, 0.1)',
                            border: '1px solid rgba(76, 175, 80, 0.2)',
                            color: '#4caf50',
                            '& .MuiAlert-icon': {
                              color: '#4caf50'
                            }
                          }}
                        >
                          {successMessage}
                        </Alert>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  
                  {projets.length === 0 && !error ? (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Box sx={{ 
                        textAlign: 'center', 
                        py: 8,
                        color: 'rgba(255,255,255,0.6)'
                      }}>
                        <FolderOffIcon sx={{ fontSize: '4rem', mb: 2, color: 'rgba(255,255,255,0.2)' }} />
                        <Typography variant="h6">
                          Vous n'avez aucun projet pour le moment.
                        </Typography>
                      </Box>
                    </motion.div>
                  ) : (
                    <Box sx={{ 
                      background: 'rgba(255,255,255,0.03)',
                      borderRadius: 1,
                      border: '1px solid rgba(255,255,255,0.05)'
                    }}>
                      <List sx={{ p: 0 }}>
                        <AnimatePresence>
                          {projets.map((projet, index) => (
                            <motion.div
                              key={projet.id}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: 20 }}
                              transition={{ duration: 0.3, delay: index * 0.1 }}
                            >
                              <ListItem
                                sx={{
                                  py: 2,
                                  px: 3,
                                  transition: 'all 0.3s ease',
                                  '&:hover': {
                                    background: 'rgba(255,255,255,0.05)'
                                  }
                                }}
                              >
                                <ListItemText
                                  primary={
                                    <Typography variant="h6" sx={{ 
                                      color: 'white',
                                      fontWeight: 500,
                                      mb: 1
                                    }}>
                                      {projet.titre || projet.nom || 'Projet sans titre'}
                                    </Typography>
                                  }
                                  secondary={
                                    <Chip 
                                      label={`ID: ${projet.id}`}
                                      size="small"
                                      sx={{
                                        background: 'rgba(255,255,255,0.1)',
                                        color: 'rgba(255,255,255,0.7)',
                                        fontSize: '0.75rem'
                                      }}
                                    />
                                  }
                                />
                                <ListItemSecondaryAction>
                                  <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                                    <IconButton 
                                      onClick={() => handleDeleteClick(projet)}
                                      sx={{
                                        background: 'rgba(255,107,107,0.1)',
                                        color: '#ff6b6b',
                                        border: '1px solid rgba(255,107,107,0.3)',
                                        '&:hover': {
                                          background: 'rgba(255,107,107,0.2)'
                                        }
                                      }}
                                    >
                                      <DeleteIcon />
                                    </IconButton>
                                  </motion.div>
                                </ListItemSecondaryAction>
                              </ListItem>
                              {index < projets.length - 1 && (
                                <Divider sx={{ backgroundColor: 'rgba(255,255,255,0.05)' }} />
                              )}
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </List>
                    </Box>
                  )}
                </>
              )}
            </CardContent>
            
            {/* Footer */}
            <Box sx={{ 
              px: 3, 
              py: 2, 
              background: 'rgba(0,0,0,0.3)',
              borderTop: '1px solid rgba(255,255,255,0.05)'
            }}>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)' }}>
                Total: {projets.length} projet{projets.length !== 1 ? 's' : ''}
              </Typography>
            </Box>
          </Card>
        </motion.div>
      </Container>

      {/* Dialog de confirmation */}
      <Dialog
        open={deleteDialogOpen}
        onClose={handleDeleteCancel}
        PaperProps={{
          sx: {
            background: 'rgba(30, 30, 30, 0.95)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 2,
            color: 'white'
          }
        }}
      >
        <DialogTitle sx={{ 
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          background: 'rgba(40,40,40,0.5)',
          borderBottom: '1px solid rgba(255,255,255,0.1)'
        }}>
          <WarningIcon sx={{ color: '#ff6b6b' }} />
          Confirmer la suppression
        </DialogTitle>
        <DialogContent sx={{ py: 3 }}>
          <DialogContentText sx={{ color: 'rgba(255,255,255,0.7)' }}>
            Êtes-vous sûr de vouloir supprimer le projet "{projetToDelete?.titre || projetToDelete?.nom || 'sans titre'}" ? 
            Cette action est irréversible.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ p: 2, background: 'rgba(40,40,40,0.5)', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <Button 
            onClick={handleDeleteCancel}
            sx={{ 
              color: 'rgba(255,255,255,0.7)',
              '&:hover': {
                background: 'rgba(255,255,255,0.05)'
              }
            }}
          >
            Annuler
          </Button>
          <Button 
            onClick={handleDeleteConfirm}
            variant="contained"
            sx={{
              background: 'rgba(255,107,107,0.2)',
              color: '#ff6b6b',
              border: '1px solid rgba(255,107,107,0.3)',
              '&:hover': {
                background: 'rgba(255,107,107,0.3)'
              }
            }}
          >
            Supprimer
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default SupprimerProjet;