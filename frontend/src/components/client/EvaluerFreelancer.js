import React, { useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Container,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  
  Alert,
  Avatar,
  Rating,
  Chip,
  
  CircularProgress,
  Stack
} from '@mui/material';
import {
  Star as StarIcon,
  StarBorder as StarBorderIcon,
 
  Email as EmailIcon,
  Work as WorkIcon,
  Send as SendIcon,
  Cancel as CancelIcon,
  RateReview as RateReviewIcon
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

const EvaluerFreelancer = () => {
  const { projetId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  
  const freelancer = location.state?.freelancer || {};
  const [note, setNote] = useState(0);
  const [commentaire, setCommentaire] = useState('');
  const [message, setMessage] = useState(null);
  const [errors, setErrors] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors(null);

    try {
      const response = await fetch(
        `http://localhost:8000/api/evaluer-a-freelancer/${projetId}/`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': getCookie('csrftoken'),
          },
          credentials: 'include',
          body: JSON.stringify({
            note: parseInt(note),
            commentaire: commentaire,
          }),
        }
      );

      if (response.ok) {
        setMessage("Évaluation enregistrée avec succès !");
        setTimeout(() => navigate('/client/freelancers-a-evaluer'), 1500);
      } else {
        const errorData = await response.json();
        setErrors(errorData.error || "Erreur lors de l'envoi");
      }
    } catch (err) {
      setErrors("Erreur réseau");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getRatingText = (rating) => {
    const texts = {
      1: "Très insatisfaisant",
      2: "Insatisfaisant", 
      3: "Correct",
      4: "Satisfaisant",
      5: "Excellent"
    };
    return texts[rating] || "";
  };

  return (
    <Box sx={{ 
      background: `linear-gradient(135deg, rgba(0,0,0,0.8), rgba(30,30,30,0.9))`, 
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
        background: 'radial-gradient(circle at 40% 70%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 30%, rgba(255,255,255,0.05) 0%, transparent 50%)',
        pointerEvents: 'none'
      }
    }}>
      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card sx={{ 
            borderRadius: 4, 
            boxShadow: '0 25px 80px rgba(0,0,0,0.3)',
            background: 'rgba(0,0,0,0.85)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.1)',
            overflow: 'hidden'
          }}>
            {/* Header */}
            <Box sx={{ 
              background: 'linear-gradient(135deg, #667ea 0%, #764ba2 100%)',
              p: 4,
              position: 'relative',
              '&::after': {
                content: '""',
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '1px',
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)'
              }
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <RateReviewIcon sx={{ fontSize: '2rem', color: 'white' }} />
                <Typography variant="h4" fontWeight="bold" sx={{ 
                  color: 'white',
                  textShadow: '0 2px 10px rgba(0,0,0,0.3)'
                }}>
                  Évaluer le Freelancer
                </Typography>
              </Box>
            </Box>
            
            <CardContent sx={{ p: 4 }}>
              {/* Informations du freelancer */}
              {freelancer && Object.keys(freelancer).length > 0 && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <Card sx={{ 
                    mb: 4,
                    background: 'rgba(255,255,255,0.08)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    borderRadius: 3
                  }}>
                    <CardContent sx={{ p: 3 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                        <Avatar sx={{ 
                          width: 70, 
                          height: 70,
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          fontSize: '1.8rem',
                          boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)'
                        }}>
                          {freelancer.freelancer_prenom?.charAt(0) || 'F'}
                        </Avatar>
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="h5" fontWeight="bold" sx={{ 
                            color: 'white',
                            mb: 1
                          }}>
                            {freelancer.freelancer_nom} {freelancer.freelancer_prenom}
                          </Typography>
                          <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
                            <Chip 
                              icon={<EmailIcon />}
                              label={freelancer.freelancer_email}
                              size="small"
                              sx={{
                                background: 'rgba(255,255,255,0.1)',
                                color: 'rgba(255,255,255,0.8)',
                                '& .MuiChip-icon': {
                                  color: 'rgba(255,255,255,0.6)'
                                }
                              }}
                            />
                          </Stack>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <WorkIcon sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.2rem' }} />
                            <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                              Projet: {freelancer.projet_titre}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                </motion.div>
              )}

              {/* Messages */}
              <AnimatePresence>
                {message && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Alert 
                      severity="success"
                      sx={{ 
                        mb: 3,
                        borderRadius: 3,
                        background: 'rgba(76, 175, 80, 0.1)',
                        border: '1px solid rgba(76, 175, 80, 0.3)',
                        color: '#4caf50',
                        '& .MuiAlert-icon': {
                          color: '#4caf50'
                        }
                      }}
                    >
                      {message}
                    </Alert>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {errors && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Alert 
                      severity="error"
                      sx={{ 
                        mb: 3,
                        borderRadius: 3,
                        background: 'rgba(244, 67, 54, 0.1)',
                        border: '1px solid rgba(244, 67, 54, 0.3)',
                        color: '#ff6b6b',
                        '& .MuiAlert-icon': {
                          color: '#ff6b6b'
                        }
                      }}
                    >
                      {errors}
                    </Alert>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Formulaire d'évaluation */}
              <motion.form 
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Box sx={{ 
                  background: 'rgba(255,255,255,0.05)',
                  borderRadius: 3,
                  p: 4,
                  border: '1px solid rgba(255,255,255,0.1)'
                }}>
                  {/* Note avec étoiles */}
                  <Box sx={{ mb: 4 }}>
                    <Typography variant="h6" sx={{ 
                      color: 'white', 
                      mb: 2,
                      fontWeight: 600
                    }}>
                      Note d'évaluation
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                      <Rating
                        value={note}
                        onChange={(event, newValue) => setNote(newValue)}
                        size="large"
                        icon={<StarIcon sx={{ fontSize: '2rem' }} />}
                        emptyIcon={<StarBorderIcon sx={{ fontSize: '2rem', color: 'rgba(255,255,255,0.3)' }} />}
                        sx={{
                          '& .MuiRating-iconFilled': {
                            color: '#ffd700'
                          },
                          '& .MuiRating-iconHover': {
                            color: '#ffed4e'
                          }
                        }}
                      />
                      {note > 0 && (
                        <Chip 
                          label={getRatingText(note)}
                          sx={{
                            background: `linear-gradient(135deg, ${
                              note <= 2 ? '#ff6b6b, #ee5a52' : 
                              note === 3 ? '#ffa726, #ff9800' : 
                              '#4caf50, #2e7d32'
                            })`,
                            color: 'white',
                            fontWeight: 600
                          }}
                        />
                      )}
                    </Box>
                  </Box>

                  {/* Commentaire */}
                  <Box sx={{ mb: 4 }}>
                    <Typography variant="h6" sx={{ 
                      color: 'white', 
                      mb: 2,
                      fontWeight: 600
                    }}>
                      Commentaire (optionnel)
                    </Typography>
                    <TextField
                      multiline
                      rows={4}
                      fullWidth
                      value={commentaire}
                      onChange={(e) => setCommentaire(e.target.value)}
                      placeholder="Partagez votre expérience avec ce freelancer..."
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          backgroundColor: 'rgba(255,255,255,0.08)',
                          borderRadius: 2,
                          color: 'white',
                          '& fieldset': {
                            borderColor: 'rgba(255,255,255,0.2)',
                            borderWidth: '1px'
                          },
                          '&:hover fieldset': {
                            borderColor: 'rgba(255,255,255,0.4)'
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: '#667eea'
                          }
                        },
                        '& .MuiInputBase-input::placeholder': {
                          color: 'rgba(255,255,255,0.5)'
                        }
                      }}
                    />
                  </Box>

                  {/* Boutons d'action */}
                  <Stack direction="row" spacing={2} justifyContent="flex-end">
                    <Button
                      variant="outlined"
                      onClick={() => navigate('/client/freelancers-a-evaluer')}
                      startIcon={<CancelIcon />}
                      sx={{
                        borderColor: 'rgba(255,255,255,0.3)',
                        color: 'rgba(255,255,255,0.8)',
                        px: 3,
                        py: 1.5,
                        borderRadius: 2,
                        '&:hover': {
                          borderColor: 'rgba(255,255,255,0.5)',
                          background: 'rgba(255,255,255,0.1)'
                        }
                      }}
                    >
                      Annuler
                    </Button>
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        type="submit"
                        variant="contained"
                        disabled={isSubmitting || note === 0}
                        startIcon={isSubmitting ? <CircularProgress size={20} /> : <SendIcon />}
                        sx={{
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          px: 4,
                          py: 1.5,
                          borderRadius: 2,
                          boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)',
                          '&:hover': {
                            background: 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)',
                            boxShadow: '0 12px 35px rgba(102, 126, 234, 0.4)'
                          },
                          '&.Mui-disabled': {
                            background: 'rgba(255,255,255,0.1)',
                            color: 'rgba(255,255,255,0.4)'
                          }
                        }}
                      >
                        {isSubmitting ? 'Envoi en cours...' : 'Envoyer l\'évaluation'}
                      </Button>
                    </motion.div>
                  </Stack>
                </Box>
              </motion.form>
            </CardContent>
          </Card>
        </motion.div>
      </Container>
    </Box>
  );
};

function getCookie(name) {
  let cookieValue = null;
  if (document.cookie && document.cookie !== '') {
    const cookies = document.cookie.split(';');
    for (let i = 0; i < cookies.length; i++) {
      const cookie = cookies[i].trim();
      if (cookie.substring(0, name.length + 1) === name + '=') {
        cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
        break;
      }
    }
  }
  return cookieValue;
}

export default EvaluerFreelancer;