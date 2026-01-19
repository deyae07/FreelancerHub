// App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import { CookiesProvider } from 'react-cookie';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import FAQ from './components/FAQ';
import Login from './components/Login';
import About from './components/About';
import Register from './components/Register';
import RegisterFreelancer from './components/RegisterFreelancer';
import RegisterClient from './components/RegisterClient';
import RegisterAdmin from './components/RegisterAdmin';
import FreelancerDashboard from './components/FreelancerDashboard';
import ModifierProfil from './components/ModifierProfil';
import ClientDashboard from './components/ClientDashboard';
import CreerProjet from './components/client/CreerProjet';
import ModifierProjet from './components/client/ModifierProjet';
import SupprimerProjet from './components/client/SupprimerProjet';
import ListeFreelancersAEvaluer from './components/client/ListeFreelancersAEvaluer';
import SupprimerCompte from './components/client/SupprimerCompte';
import SuivreAvancement from './components/client/SuivreAvancement';
import ModifierDisponibilite from './components/modifier_disp';
import EvaluerFreelancer from './components/client/EvaluerFreelancer';
import TousLesProjets from './components/TousLesProjets';
import ProjetsDisponibles from './components/ProjetsDisponibles';
import MesProjets from './components/MesProjets';
import RedirectEvaluer from './components/client/RedirectEvaluer';
import Unauthorized from './components/Unauthorized';
import ProProjects from './components/ProProjects';
import { AuthContext } from './context/AuthContext';
import { AuthProvider } from './context/AuthContext';
import 'bootstrap/dist/css/bootstrap.min.css';


const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isLoggedIn, role } = React.useContext(AuthContext);
  
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }
  
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/unauthorized" replace />;
  }
  
  return children;
};

const App = () => {
  return (
    <AuthProvider>
      <CookiesProvider> {/* <-- Placé ici pour englober tout */}
        <Router>
          <Navbar />
          <Routes>
            {/* Routes publiques */}
            <Route path="/" element={<HomePage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/register/freelancer" element={<RegisterFreelancer />} />
            <Route path="/register/client" element={<RegisterClient />} />
            <Route path="/register/admin" element={<RegisterAdmin />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/about" element={<About />} />
            <Route path="/unauthorized" element={<Unauthorized />} />

            {/* Routes communes protégées */}
            <Route 
              path="/modifier-profil" 
              element={
                <ProtectedRoute allowedRoles={['client', 'freelancer']}>
                  <ModifierProfil />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/projets/consulter" 
              element={
                <ProtectedRoute allowedRoles={['client', 'freelancer']}>
                  <ProjetsDisponibles />
                </ProtectedRoute>
              } 
            />

            {/* Routes client */}
            <Route 
              path="/dashboard/client" 
              element={
                <ProtectedRoute allowedRoles={['client']}>
                  <ClientDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/client/creer-projet" 
              element={
                <ProtectedRoute allowedRoles={['client']}>
                  <CreerProjet />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/client/modifier-projet" 
              element={
                <ProtectedRoute allowedRoles={['client']}>
                  <ModifierProjet />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/client/supprimer-projet" 
              element={
                <ProtectedRoute allowedRoles={['client']}>
                  <SupprimerProjet />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/client/liste-freelancers" 
              element={
                <ProtectedRoute allowedRoles={['client']}>
                  <ListeFreelancersAEvaluer />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/client/suivre-avancement" 
              element={
                <ProtectedRoute allowedRoles={['client']}>
                  <SuivreAvancement />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/client/supprimer-compte" 
              element={
                <ProtectedRoute allowedRoles={['client']}>
                  <SupprimerCompte />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/client/evaluer-freelancer/:projetId" 
              element={
                <ProtectedRoute allowedRoles={['client']}>
                  <EvaluerFreelancer />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/client/evaluer-freelancer" 
              element={
                <ProtectedRoute allowedRoles={['client']}>
                  <RedirectEvaluer />
                </ProtectedRoute>
              } 
            />

            {/* Routes freelancer */}
            <Route 
              path="/dashboard/freelancer" 
              element={
                <ProtectedRoute allowedRoles={['freelancer']}>
                  <FreelancerDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/freelancer/disponibilite" 
              element={
                <ProtectedRoute allowedRoles={['freelancer']}>
                  <ModifierDisponibilite />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/freelancer/tous-les-projets" 
              element={
                <ProtectedRoute allowedRoles={['freelancer']}>
                  <TousLesProjets />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/freelancer/mes-projets" 
              element={
                <ProtectedRoute allowedRoles={['freelancer']}>
                  <MesProjets />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/freelancer/projets-professionnels" 
              element={
                <ProtectedRoute allowedRoles={['freelancer']}>
                  <ProProjects />
                </ProtectedRoute>
              } 
            />

            
<Route 
  path="/freelancer/projets-disponibles" 
  element={
    <ProtectedRoute allowedRoles={['freelancer']}>
      <ProjetsDisponibles />
    </ProtectedRoute>
  } 
/>

<Route 
  path="/freelancer/tous-les-projets" 
  element={
    <ProtectedRoute allowedRoles={['freelancer']}>
      <TousLesProjets />
    </ProtectedRoute>
  } 
/>

            {/* Redirection pour les routes inconnues */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Footer />
        </Router>
      </CookiesProvider>
    </AuthProvider>
  );
};

export default App;
