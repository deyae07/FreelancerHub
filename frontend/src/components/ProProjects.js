import React from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  
  Divider,
  Button
} from '@mui/material';
import {
  Work,
  Add,
  TrendingUp,
  
  Schedule
} from '@mui/icons-material';
import { styled } from '@mui/system';

const ProfessionalCard = styled(Card)(({ theme }) => ({
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
  transition: 'transform 0.3s, box-shadow 0.3s',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 6px 16px rgba(0,0,0,0.1)'
  },
  height: '100%',
  display: 'flex',
  flexDirection: 'column'
}));

const ProProjects = () => {
  const projects = [
    {
      id: 1,
      title: 'Site Web E-commerce',
      client: 'Client Premium',
      status: 'En cours',
      deadline: '15/06/2023',
      progress: 65,
      budget: '€4,500'
    },
    {
      id: 2,
      title: 'Application Mobile',
      client: 'Startup Innovante',
      status: 'Terminé',
      deadline: '10/05/2023',
      progress: 100,
      budget: '€6,200'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'En cours': return 'primary';
      case 'Terminé': return 'success';
      default: return 'default';
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
        <Typography variant="h5" fontWeight="600">
          <Work sx={{ mr: 1, verticalAlign: 'middle' }} />
          Mes Projets Professionnels
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          sx={{ borderRadius: '8px' }}
        >
          Nouveau Projet
        </Button>
      </Box>

      <Grid container spacing={3}>
        {projects.map((project) => (
          <Grid item xs={12} sm={6} md={4} key={project.id}>
            <ProfessionalCard>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="h6" fontWeight="600">
                    {project.title}
                  </Typography>
                  <Chip
                    label={project.status}
                    color={getStatusColor(project.status)}
                    size="small"
                  />
                </Box>

                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Client: {project.client}
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <TrendingUp color="action" sx={{ mr: 1 }} />
                  <Box sx={{ width: '100%', mr: 1 }}>
                    <Box sx={{ 
                      height: '8px', 
                      backgroundColor: 'action.hover', 
                      borderRadius: '4px',
                      overflow: 'hidden'
                    }}>
                      <Box sx={{ 
                        width: `${project.progress}%`, 
                        height: '100%', 
                        backgroundColor: project.progress === 100 ? 'success.main' : 'primary.main'
                      }} />
                    </Box>
                  </Box>
                  <Typography variant="body2">
                    {project.progress}%
                  </Typography>
                </Box>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Schedule color="action" sx={{ mr: 1 }} />
                    <Typography variant="body2">
                      {project.deadline}
                    </Typography>
                  </Box>
                  <Typography variant="subtitle1" fontWeight="600">
                    {project.budget}
                  </Typography>
                </Box>
              </CardContent>
            </ProfessionalCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ProProjects;