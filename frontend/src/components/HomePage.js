import React from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  Container, 
  Grid, 
  Card, 
  CardContent, 
  CardMedia,
  Avatar
} from '@mui/material';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Couleurs harmonisées avec la navbar (noir et blanc)
const COLORS = {
  primary: '#000000',       // Noir principal
  secondary: '#333333',     // Gris foncé
  dark: '#000000',          // Textes foncés
  light: '#FFFFFF',         // Fond clair
  white: '#FFFFFF',
  black: '#000000',
  gray: '#E2E8F0',
  darkBg: '#121212',        // Pour les fonds sombres
};

// URLs des images (toutes avec le même ratio et taille similaire)
const heroImage = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80';
const freelanceWork = 'https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80';
const hireFreelancer = 'https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80';
const securePayment = 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80';
const companyLogo1 = 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/1280px-React-icon.svg.png';
const companyLogo2 = 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Tailwind_CSS_Logo.svg/1024px-Tailwind_CSS_Logo.svg.png';
const companyLogo3 = 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Npm-logo.svg/1280px-Npm-logo.svg.png';
const companyLogo4 = 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/MongoDB_Logo.svg/2560px-MongoDB_Logo.svg.png';
const testimonial1 = 'https://randomuser.me/api/portraits/women/44.jpg';
const testimonial2 = 'https://randomuser.me/api/portraits/men/32.jpg';

const HomePage = () => {
  const { isLoggedIn, role } = useAuth();

  const categories = [
    'Développement Web', 'Design Graphique', 'Rédaction', 'Marketing Digital',
    'Montage Vidéo', 'Traduction', 'Audio & Musique', 'Business'
  ];

  const features = [
    {
      title: "Trouvez des freelancers qualifiés",
      description: "Accédez à des milliers de professionnels vérifiés dans tous les domaines.",
      image: hireFreelancer,
      cta: "Recruter maintenant",
      link: '/find-freelancer'
    },
    {
      title: "Travaillez en toute liberté",
      description: "Choisissez vos projets et fixez vos propres tarifs selon vos compétences.",
      image: freelanceWork,
      cta: "Devenir freelancer",
      link: '/become-freelancer'
    },
    {
      title: "Paiements sécurisés",
      description: "Notre système de paiement escrow garantit des transactions 100% sécurisées.",
      image: securePayment,
      cta: "En savoir plus",
      link: '/how-it-works'
    }
  ];

  const testimonials = [
    {
      name: "Marie Dupont",
      role: "CEO, StartupTech",
      content: "FreelanceHub nous a permis de trouver les meilleurs développeurs pour notre projet. Un gain de temps énorme !",
      avatar: testimonial1
    },
    {
      name: "Jean Martin",
      role: "Freelance Designer",
      content: "Depuis que j'utilise FreelanceHub, j'ai multiplié mes revenus par 3. La plateforme est intuitive et pleine d'opportunités.",
      avatar: testimonial2
    }
  ];

  const companies = [companyLogo1, companyLogo2, companyLogo3, companyLogo4];

  return (
    <Box sx={{ backgroundColor: COLORS.light }}>
      {/* Hero Section */}
      <Box sx={{ 
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.85)), url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: 'white',
        py: 15,
        textAlign: 'center',
        px: 2
      }}>
        <Container maxWidth="md">
          <Typography variant="h2" component="h1" gutterBottom sx={{ 
            fontWeight: 'bold', 
            mb: 3,
            fontSize: { xs: '2rem', md: '3rem' }
          }}>
            Trouvez les meilleurs talents freelances
          </Typography>
          <Typography variant="h5" component="h2" gutterBottom sx={{ 
            mb: 4,
            fontSize: { xs: '1.2rem', md: '1.5rem' }
          }}>
            Plus de 50 catégories de services professionnels
          </Typography>
          
          {!isLoggedIn ? (
            <Box sx={{ mt: 4 }}>
              <Button 
                variant="contained" 
                sx={{ 
                  backgroundColor: COLORS.white,
                  color: COLORS.black,
                  '&:hover': {
                    backgroundColor: '#e0e0e0'
                  },
                  mr: { xs: 0, sm: 2 },
                  mb: { xs: 2, sm: 0 },
                  px: 4,
                  py: 1.5,
                  fontSize: '1.1rem',
                  minWidth: 200
                }}
                component={Link} 
                to="/register/client"
              >
                Je suis un client
              </Button>
              <Button 
                variant="outlined" 
                sx={{ 
                  px: 4,
                  py: 1.5,
                  fontSize: '1.1rem',
                  color: COLORS.white,
                  borderColor: COLORS.white,
                  minWidth: 200,
                  '&:hover': {
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    borderColor: COLORS.white
                  }
                }}
                component={Link} 
                to="/register/freelancer"
              >
                Je suis un freelancer
              </Button>
            </Box>
          ) : (
            <Button 
              variant="contained" 
              sx={{ 
                backgroundColor: COLORS.white,
                color: COLORS.black,
                '&:hover': {
                  backgroundColor: '#e0e0e0'
                },
                mt: 4,
                px: 5,
                py: 1.5,
                fontSize: '1.1rem',
                minWidth: 250
              }}
              component={Link} 
              to={`/dashboard/${role}`}
            >
              Accéder à mon tableau de bord
            </Button>
          )}
        </Container>
      </Box>

      {/* Popular Categories */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h3" align="center" gutterBottom sx={{ fontWeight: 'bold', mb: 6, color: COLORS.dark }}>
          Catégories populaires
        </Typography>
        <Grid container spacing={2} sx={{ mb: 4 }}>
          {categories.map((category, index) => (
            <Grid item xs={6} sm={4} md={3} key={index}>
              <Button 
                fullWidth 
                variant="outlined" 
                component={Link} 
                to={`/categories/${category.toLowerCase().replace(/ /g, '-')}`}
                sx={{
                  py: 2,
                  borderRadius: 1,
                  color: COLORS.dark,
                  borderColor: COLORS.gray,
                  '&:hover': {
                    backgroundColor: `${COLORS.primary}10`,
                    color: COLORS.primary,
                    borderColor: COLORS.primary
                  }
                }}
              >
                {category}
              </Button>
            </Grid>
          ))}
        </Grid>
        <Box textAlign="center">
          <Button 
            variant="text" 
            sx={{ 
              fontSize: '1.1rem',
              color: COLORS.primary,
              '&:hover': {
                backgroundColor: `${COLORS.primary}10`
              }
            }}
            component={Link} 
            to="/categories"
          >
            Voir toutes les catégories →
          </Button>
        </Box>
      </Container>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h3" align="center" gutterBottom sx={{ fontWeight: 'bold', mb: 6, color: COLORS.dark }}>
          Pourquoi choisir FreelanceHub ?
        </Typography>
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column', 
                boxShadow: 3,
                transition: 'transform 0.3s',
                border: `1px solid ${COLORS.gray}`,
                '&:hover': {
                  transform: 'translateY(-5px)',
                  borderColor: COLORS.primary
                }
              }}>
                <CardMedia
                  component="img"
                  image={feature.image}
                  alt={feature.title}
                  sx={{ 
                    height: 200,
                    objectFit: 'cover',
                    width: '100%'
                  }}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography gutterBottom variant="h5" component="h3" sx={{ fontWeight: 'bold', color: COLORS.dark }}>
                    {feature.title}
                  </Typography>
                  <Typography sx={{ mb: 2, color: COLORS.dark }}>
                    {feature.description}
                  </Typography>
                  <Button 
                    variant="outlined" 
                    sx={{
                      color: COLORS.primary,
                      borderColor: COLORS.primary,
                      '&:hover': {
                        backgroundColor: `${COLORS.primary}10`,
                        borderColor: COLORS.primary
                      }
                    }}
                    component={Link}
                    to={feature.link}
                    fullWidth
                  >
                    {feature.cta}
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* How It Works Section */}
      <Box sx={{ backgroundColor: COLORS.darkBg, color: 'white', py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" align="center" gutterBottom sx={{ fontWeight: 'bold', mb: 6 }}>
            Comment ça marche ?
          </Typography>
          <Grid container spacing={4}>
            {[
              {
                step: "1",
                title: "Créez votre compte",
                description: "Inscrivez-vous en tant que client ou freelancer en quelques minutes"
              },
              {
                step: "2",
                title: "Trouvez ou proposez des projets",
                description: "Parcourez les projets disponibles ou postez votre propre offre"
              },
              {
                step: "3",
                title: "Collaborez en toute sécurité",
                description: "Utilisez notre plateforme pour communiquer et travailler efficacement"
              },
              {
                step: "4",
                title: "Payez ou recevez votre paiement",
                description: "Notre système sécurisé garantit des transactions fiables"
              }
            ].map((item, index) => (
              <Grid item xs={12} md={3} key={index} sx={{ textAlign: 'center' }}>
                <Box sx={{
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  borderRadius: '50%',
                  width: 60,
                  height: 60,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                  fontSize: '1.5rem',
                  fontWeight: 'bold'
                }}>
                  {item.step}
                </Box>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
                  {item.title}
                </Typography>
                <Typography>
                  {item.description}
                </Typography>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Stats Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={4} sx={{ textAlign: 'center' }}>
          <Grid item xs={6} md={3}>
            <Typography variant="h3" sx={{ fontWeight: 'bold', color: COLORS.primary }}>
              50K+
            </Typography>
            <Typography variant="h6" sx={{ color: COLORS.dark }}>
              Freelancers actifs
            </Typography>
          </Grid>
          <Grid item xs={6} md={3}>
            <Typography variant="h3" sx={{ fontWeight: 'bold', color: COLORS.primary }}>
              10K+
            </Typography>
            <Typography variant="h6" sx={{ color: COLORS.dark }}>
              Projets postés
            </Typography>
          </Grid>
          <Grid item xs={6} md={3}>
            <Typography variant="h3" sx={{ fontWeight: 'bold', color: COLORS.primary }}>
              95%
            </Typography>
            <Typography variant="h6" sx={{ color: COLORS.dark }}>
              Taux de satisfaction
            </Typography>
          </Grid>
          <Grid item xs={6} md={3}>
            <Typography variant="h3" sx={{ fontWeight: 'bold', color: COLORS.primary }}>
              5M€+
            </Typography>
            <Typography variant="h6" sx={{ color: COLORS.dark }}>
              Transactions
            </Typography>
          </Grid>
        </Grid>
      </Container>

      {/* Testimonials Section */}
      <Box sx={{ backgroundColor: COLORS.light, py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" align="center" gutterBottom sx={{ fontWeight: 'bold', mb: 6, color: COLORS.dark }}>
            Témoignages
          </Typography>
          <Grid container spacing={4}>
            {testimonials.map((testimonial, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Card sx={{ 
                  p: 3, 
                  height: '100%',
                  border: `1px solid ${COLORS.gray}`,
                  '&:hover': {
                    boxShadow: `0 4px 20px ${COLORS.primary}20`
                  }
                }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Avatar 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      sx={{ width: 60, height: 60, mr: 2 }}
                    />
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', color: COLORS.dark }}>
                        {testimonial.name}
                      </Typography>
                      <Typography variant="body2" sx={{ color: COLORS.dark }}>
                        {testimonial.role}
                      </Typography>
                    </Box>
                  </Box>
                  <Typography sx={{ fontStyle: 'italic', color: COLORS.dark }}>
                    "{testimonial.content}"
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Trusted Companies */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h5" align="center" gutterBottom sx={{ mb: 4, color: COLORS.dark }}>
          Ils nous font confiance
        </Typography>
        <Grid container spacing={4} sx={{ alignItems: 'center' }}>
          {companies.map((company, index) => (
            <Grid item xs={6} sm={3} key={index} sx={{ textAlign: 'center' }}>
              <Box 
                component="img" 
                src={company} 
                alt={`Company ${index + 1}`} 
                sx={{ 
                  maxWidth: '100%', 
                  maxHeight: 60,
                  filter: 'grayscale(100%)',
                  opacity: 0.7,
                  transition: 'all 0.3s',
                  '&:hover': {
                    filter: 'grayscale(0%)',
                    opacity: 1
                  }
                }}
              />
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* CTA Section */}
      <Box sx={{ backgroundColor: COLORS.darkBg, color: 'white', py: 8 }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Typography variant="h3" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
            Prêt à commencer ?
          </Typography>
          <Typography variant="h5" gutterBottom sx={{ mb: 4 }}>
            Rejoignez la plus grande communauté de freelances en France
          </Typography>
          <Button 
            variant="contained" 
            sx={{ 
              backgroundColor: COLORS.white,
              color: COLORS.black,
              px: 6,
              py: 1.5,
              fontSize: '1.1rem',
              fontWeight: 'bold',
              '&:hover': {
                backgroundColor: `${COLORS.white}dd`,
                transform: 'translateY(-2px)'
              }
            }}
            component={Link} 
            to={isLoggedIn ? `/dashboard/${role}` : '/register'}
          >
            {isLoggedIn ? 'Accéder à mon compte' : 'Commencer maintenant'}
          </Button>
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;