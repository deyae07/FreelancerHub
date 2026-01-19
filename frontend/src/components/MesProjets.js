import React, { useEffect, useState } from 'react';
import { 
  Typography, 
  Box, 
  Card, 
  CardContent, 
  Container,
  CircularProgress,
  Chip
} from '@mui/material';
import { 
  WorkOutline, 
  AttachMoney, 
  Event, 
  CheckCircle,
  ErrorOutline
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const MesProjets = () => {
  const [projets, setProjets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:8000/api/consulter-projets/', {
      credentials: 'include',
    })
      .then((res) => res.json())
      .then((data) => {
        setProjets(data.projets_attribues || []);
        setLoading(false);
      })
      .catch(() => {
        setError("Erreur lors du chargement des projets.");
        setLoading(false);
      });
  }, []);

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'en cours':
        return 'primary';
      case 'terminé':
        return 'success';
      case 'en attente':
        return 'warning';
      default:
        return 'default';
    }
  };

  return (
    <Box sx={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 30%, #8e44ad 60%, #9b59b6 100%)',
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
        background: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.05) 0%, transparent 50%)',
        pointerEvents: 'none'
      }
    }}>
      <Container maxWidth="md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card sx={{ 
            borderRadius: 4, 
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
            background: 'rgba(0,0,0,0.8)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.1)',
            color: 'white',
            mb: 4
          }}>
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <WorkOutline sx={{ 
                  fontSize: 40, 
                  mr: 2,
                  color: 'rgba(255,255,255,0.8)'
                }} />
                <Typography variant="h4" sx={{ 
                  fontWeight: 'bold',
                  background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                  Mes Projets Attribués
                </Typography>
              </Box>

              {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                  <CircularProgress sx={{ color: 'white' }} />
                </Box>
              ) : error ? (
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center',
                  backgroundColor: 'rgba(255, 0, 0, 0.1)',
                  p: 2,
                  borderRadius: 2,
                  mb: 3
                }}>
                  <ErrorOutline color="error" sx={{ mr: 1 }} />
                  <Typography color="error">{error}</Typography>
                </Box>
              ) : projets.length === 0 ? (
                <Typography variant="body1" sx={{ 
                  color: 'rgba(255,255,255,0.7)',
                  textAlign: 'center',
                  py: 4
                }}>
                  Aucun projet attribué pour le moment.
                </Typography>
              ) : (
                <Box sx={{ mt: 2 }}>
                  {projets.map((projet) => (
                    <motion.div
                      key={projet.id}
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Card sx={{ 
                        mb: 3,
                        borderRadius: 3,
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        '&:hover': {
                          background: 'rgba(255,255,255,0.1)'
                        }
                      }}>
                        <CardContent sx={{ p: 3 }}>
                          <Typography variant="h6" sx={{ 
                            fontWeight: 'bold',
                            mb: 1,
                            color: 'white'
                          }}>
                            {projet.titre}
                          </Typography>
                          
                          <Typography variant="body2" sx={{ 
                            mb: 2,
                            color: 'rgba(255,255,255,0.7)'
                          }}>
                            {projet.description}
                          </Typography>
                          
                          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mt: 2 }}>
                            <Chip
                              icon={<AttachMoney />}
                              label={`Budget: ${projet.budget} €`}
                              sx={{ 
                                background: 'rgba(76, 175, 80, 0.2)',
                                color: 'white'
                              }}
                            />
                            
                            <Chip
                              icon={<Event />}
                              label={`Date limite: ${projet.date_limite || "Non spécifiée"}`}
                              sx={{ 
                                background: 'rgba(255, 152, 0, 0.2)',
                                color: 'white'
                              }}
                            />
                            
                            <Chip
                              icon={<CheckCircle />}
                              label={`Statut: ${projet.statut}`}
                              color={getStatusColor(projet.statut)}
                              sx={{ 
                                background: (theme) => 
                                  theme.palette[getStatusColor(projet.statut)]?.light + '33',
                                color: 'white'
                              }}
                            />
                          </Box>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </Box>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </Container>
    </Box>
  );
};

export default MesProjets;