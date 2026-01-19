import React from 'react';
import { Typography, Button, Grid, Box, Card, CardContent, Avatar } from '@mui/material';
import { motion } from 'framer-motion';

const colors = {
  primary: '#2d2d6b',
  secondary: '#29b2fe',
  accent: '#ff6b35',
  light: '#f8f9fa',
  dark: '#1a1a2e',
  success: '#00bfa6',
  white: '#ffffff'
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      duration: 0.6
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function Dashboard() {
  const stats = [
    { value: '12', label: 'Projets actifs', color: colors.secondary },
    { value: '€4,850', label: 'Revenus ce mois', color: colors.success },
    { value: '98%', label: 'Taux de réussite', color: colors.accent }
  ];

  const quickActions = [
    { label: 'Publier un projet', icon: '📋', color: colors.primary },
    { label: 'Parcourir les talents', icon: '🔍', color: colors.secondary },
    { label: 'Messages', icon: '✉️', color: colors.accent },
    { label: 'Paramètres', icon: '⚙️', color: colors.dark }
  ];

  return (
    <Box sx={{ 
      p: 4, 
      backgroundColor: colors.light,
      minHeight: '100vh'
    }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          mb: 4,
          p: 2,
          borderRadius: 2,
          background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%)`,
          color: colors.white
        }}>
          <Avatar sx={{ 
            width: 56, 
            height: 56, 
            mr: 2,
            bgcolor: colors.white,
            color: colors.primary
          }}>
            👋
          </Avatar>
          <Box>
            <Typography variant="h5" fontWeight="bold">
              Bon retour, John Doe!
            </Typography>
            <Typography variant="body2">
              Voici ce qui se passe sur votre compte aujourd'hui
            </Typography>
          </Box>
        </Box>
      </motion.div>

      {/* Statistiques */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {stats.map((stat, index) => (
            <Grid item xs={12} md={4} key={index}>
              <motion.div variants={itemVariants}>
                <Card sx={{ 
                  borderRadius: 3,
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                  borderLeft: `4px solid ${stat.color}`
                }}>
                  <CardContent>
                    <Typography variant="h3" fontWeight="bold" color={stat.color}>
                      {stat.value}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {stat.label}
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </motion.div>

      {/* Actions rapides */}
      <Typography variant="h6" fontWeight="bold" sx={{ mb: 3, color: colors.dark }}>
        Actions rapides
      </Typography>
      
      <Grid container spacing={2}>
        {quickActions.map((action, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Button
              variant="contained"
              fullWidth
              startIcon={<Box sx={{ fontSize: '1.5rem' }}>{action.icon}</Box>}
              sx={{
                py: 3,
                borderRadius: 2,
                backgroundColor: action.color,
                color: colors.white,
                fontWeight: 'bold',
                textTransform: 'none',
                justifyContent: 'flex-start',
                pl: 3,
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                '&:hover': {
                  transform: 'translateY(-3px)',
                  boxShadow: `0 6px 12px ${action.color}40`,
                  backgroundColor: action.color,
                },
                transition: 'all 0.3s ease'
              }}
            >
              {action.label}
            </Button>
          </Grid>
        ))}
      </Grid>

      {/* Projets récents */}
      <Typography variant="h6" fontWeight="bold" sx={{ mt: 6, mb: 3, color: colors.dark }}>
        Vos projets récents
      </Typography>
      
      <Grid container spacing={3}>
        {[1, 2, 3].map((item, index) => (
          <Grid item xs={12} key={index}>
            <Card sx={{ 
              borderRadius: 2,
              boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
              '&:hover': {
                boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
              },
              transition: 'all 0.3s ease'
            }}>
              <CardContent sx={{ display: 'flex', alignItems: 'center' }}>
                <Avatar sx={{ 
                  bgcolor: colors.secondary, 
                  color: colors.white,
                  mr: 2
                }}>
                  {index + 1}
                </Avatar>
                <Box sx={{ flexGrow: 1 }}>
                  <Typography fontWeight="bold">Site web e-commerce</Typography>
                  <Typography variant="body2" color="text.secondary">
                    En cours • 3 propositions reçues
                  </Typography>
                </Box>
                <Button 
                  variant="outlined"
                  sx={{ 
                    borderColor: colors.primary,
                    color: colors.primary,
                    '&:hover': {
                      backgroundColor: `${colors.primary}10`
                    }
                  }}
                >
                  Voir
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}