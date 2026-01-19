// frontend/src/api/api.js
import axios from 'axios';

// ✅ Crée une instance Axios avec les cookies de session
const api = axios.create({
  baseURL: 'http://localhost:8000',
  withCredentials: true,
});

export default api;

// ✅ Fonction pour la connexion
export async function login(email, password) {
  try {
    const response = await api.post('/api/login/', { email, password }, { withCredentials: true });
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la connexion:', error);
    throw error;
  }
}

// ✅ Fonction pour récupérer le profil utilisateur
export const getProfile = () => {
  return api
    .get('/api/profil/') // api utilise déjà withCredentials
    .then(response => response.data)
    .catch(error => {
      console.error('Erreur lors de la récupération du profil :', error);
      throw error;
    });
};

// ✅ Fonction pour se déconnecter
export async function logout() {
  try {
    await api.post('/logout/');
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    return true;
  } catch (error) {
    console.error('Erreur lors de la déconnexion:', error);
    throw error;
  }
}
// fonction pour suppression de compte
export const deleteAccount = async () => {
  const response = await axios.delete('http://localhost:8000/api/delete-my-account/', {
    withCredentials: true,
  });
  return response.data;
};

