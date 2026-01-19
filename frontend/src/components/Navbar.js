import React, { useContext, useState, useEffect } from 'react';
import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import { styled } from '@mui/system';
import { AuthContext } from '../context/AuthContext';

const StyledAppBar = styled(AppBar)(({ scrolled }) => ({
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  zIndex: 1100,
  backgroundColor: scrolled ? '#0A192F' : 'transparent',
  backdropFilter: scrolled ? 'blur(12px)' : 'none',
  boxShadow: scrolled ? '0 4px 12px rgba(0, 0, 0, 0.1)' : 'none',
  transition: 'all 0.4s ease-in-out',
}));

const StyledButton = styled(Button)(({ scrolled, isDashboard }) => ({
  color: isDashboard || scrolled ? '#fff' : '#0A192F',
  marginLeft: '12px',
  fontWeight: 500,
  padding: '8px 18px',
  borderRadius: '24px',
  textTransform: 'none',
  fontSize: '0.95rem',
  transition: 'all 0.3s ease',
  '&:hover': {
    backgroundColor: isDashboard || scrolled ? 'rgba(255,255,255,0.12)' : 'rgba(10,25,47,0.08)',
    transform: 'translateY(-1px)',
    boxShadow: '0 3px 10px rgba(0,0,0,0.1)',
  },
}));

const LogoButton = styled(Button)(({ scrolled, isDashboard }) => ({
  fontSize: '1.7rem',
  fontWeight: 700,
  color: isDashboard || scrolled ? '#fff' : '#0A192F',
  textTransform: 'none',
  '&:hover': {
    backgroundColor: 'transparent',
    transform: 'scale(1.04)',
  },
}));

const Navbar = () => {
  const { isLoggedIn, role, logout } = useContext(AuthContext);
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const isDashboard = location.pathname.startsWith('/dashboard');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <StyledAppBar scrolled={scrolled || isDashboard}>
        <Toolbar sx={{ minHeight: '72px', px: { xs: 2, sm: 4 } }}>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            <LogoButton component={Link} to={isDashboard ? `/dashboard/${role}` : '/'} scrolled={scrolled} isDashboard={isDashboard}>
              FreelanceHub
            </LogoButton>
          </Typography>

          {/* Dashboard navbar */}
          {isDashboard && (
            <>
              {role === 'client' && (
                <>
                  <StyledButton component={Link} to="/client/creer-projet" scrolled isDashboard>
                    Créer projet
                  </StyledButton>
                  <StyledButton component={Link} to="/client/messages" scrolled isDashboard>
                    Messages
                  </StyledButton>
                </>
              )}
              {role === 'freelancer' && (
                <>
                  <StyledButton component={Link} to="/freelancer/projets" scrolled isDashboard>
                    Projets disponibles
                  </StyledButton>
                  <StyledButton component={Link} to="/freelancer/mes-projets" scrolled isDashboard>
                    Mes projets
                  </StyledButton>
                </>
              )}
              <StyledButton component={Link} to="/modifier-profil" scrolled isDashboard>
                Profil
              </StyledButton>
              <StyledButton onClick={logout} scrolled isDashboard>
                Déconnexion
              </StyledButton>
            </>
          )}

          {/* Public pages navbar */}
          {!isDashboard && (
            <>
              {!isLoggedIn ? (
                <>
                  <StyledButton component={Link} to="/about" scrolled={scrolled}>
                    À propos
                  </StyledButton>
                  <StyledButton component={Link} to="/faq" scrolled={scrolled}>
                    FAQ
                  </StyledButton>
                  <StyledButton
                    component={Link}
                    to="/login"
                    scrolled={scrolled}
                    sx={{
                      border: scrolled ? '1px solid rgba(255,255,255,0.3)' : '1px solid #0A192F',
                      color: scrolled ? '#fff' : '#0A192F',
                    }}
                  >
                    Connexion
                  </StyledButton>
                  <StyledButton
                    component={Link}
                    to="/register"
                    scrolled={scrolled}
                    sx={{
                      backgroundColor: '#0070f3',
                      color: '#fff',
                      '&:hover': {
                        backgroundColor: '#0058cc',
                      },
                    }}
                  >
                    Inscription
                  </StyledButton>
                </>
              ) : (
                <StyledButton
                  component={Link}
                  to={`/dashboard/${role}`}
                  scrolled={scrolled}
                  sx={{
                    backgroundColor: '#0070f3',
                    color: '#fff',
                    '&:hover': {
                      backgroundColor: '#0058cc',
                    },
                  }}
                >
                  Mon tableau de bord
                </StyledButton>
              )}
            </>
          )}
        </Toolbar>
      </StyledAppBar>
      <div style={{ height: '72px' }} /> {/* Compense la navbar fixe */}
    </>
  );
};

export default Navbar;
