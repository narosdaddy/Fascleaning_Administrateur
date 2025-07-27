import axios from 'axios'
import { useToast } from 'vue-toastification'

// Configuration de base d'Axios
const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Intercepteur pour ajouter automatiquement le token JWT
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Intercepteur pour gérer les réponses et erreurs
api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    const toast = useToast()
    
    if (error.response) {
      // Erreur de réponse du serveur
      const { status, data } = error.response
      
      switch (status) {
        case 401:
          // Token expiré ou invalide
          localStorage.removeItem('token')
          localStorage.removeItem('user')
          window.location.href = '/login'
          toast.error('Session expirée. Veuillez vous reconnecter.')
          break
        case 403:
          toast.error('Accès refusé. Vous n\'avez pas les permissions nécessaires.')
          break
        case 404:
          toast.error('Ressource non trouvée.')
          break
        case 422:
          // Erreur de validation
          if (data && typeof data === 'object') {
            const errors = Object.values(data).flat()
            errors.forEach(error => toast.error(error))
          } else {
            toast.error('Données invalides.')
          }
          break
        case 500:
          toast.error('Erreur serveur. Veuillez réessayer plus tard.')
          break
        default:
          toast.error(data?.message || 'Une erreur est survenue.')
      }
    } else if (error.request) {
      // Erreur de réseau
      toast.error('Erreur de connexion. Vérifiez votre connexion internet.')
    } else {
      // Autre erreur
      toast.error('Une erreur inattendue est survenue.')
    }
    
    return Promise.reject(error)
  }
)

// Méthodes API spécifiques pour FastCleaning

// Authentification
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  test: () => api.get('/auth/test'),
}

// Utilisateurs
export const usersAPI = {
  getAll: () => api.get('/utilisateurs'),
  getById: (id) => api.get(`/utilisateurs/${id}`),
  getByRole: (role) => api.get(`/utilisateurs/role/${role}`),
  getActive: () => api.get('/utilisateurs/active'),
  search: (keyword) => api.get(`/utilisateurs/search?keyword=${keyword}`),
  create: (userData) => api.post('/utilisateurs', userData),
  update: (id, userData) => api.put(`/utilisateurs/${id}`, userData),
  delete: (id) => api.delete(`/utilisateurs/${id}`),
  activate: (id) => api.patch(`/utilisateurs/${id}/activate`),
  getAgents: () => api.get('/utilisateurs/agents'),
  getClients: () => api.get('/utilisateurs/clients'),
}

// Points de collecte
export const pointsCollecteAPI = {
  getAll: () => api.get('/points-collecte'),
  getById: (id) => api.get(`/points-collecte/${id}`),
  getByType: (type) => api.get(`/points-collecte/type/${type}`),
  getActive: () => api.get('/points-collecte/active'),
  search: (keyword) => api.get(`/points-collecte/search?keyword=${keyword}`),
  getByProximite: (lat, lng, rayon) => 
    api.get(`/points-collecte/proximite?latitude=${lat}&longitude=${lng}&rayon=${rayon}`),
  getByNiveauRemplissage: (seuil) => 
    api.get(`/points-collecte/niveau-remplissage?seuil=${seuil}`),
  getNecessitantCollecte: () => api.get('/points-collecte/necessitant-collecte'),
  create: (pointData) => api.post('/points-collecte', pointData),
  update: (id, pointData) => api.put(`/points-collecte/${id}`, pointData),
  delete: (id) => api.delete(`/points-collecte/${id}`),
  updateNiveauRemplissage: (id, niveau) => 
    api.patch(`/points-collecte/${id}/niveau-remplissage?nouveauNiveau=${niveau}`),
  updateDerniereCollecte: (id) => api.patch(`/points-collecte/${id}/derniere-collecte`),
}

// Collectes (à implémenter quand l'API sera disponible)
export const collectesAPI = {
  getAll: () => api.get('/collectes'),
  getById: (id) => api.get(`/collectes/${id}`),
  create: (collecteData) => api.post('/collectes', collecteData),
  update: (id, collecteData) => api.put(`/collectes/${id}`, collecteData),
  delete: (id) => api.delete(`/collectes/${id}`),
}

// Tournées (à implémenter quand l'API sera disponible)
export const tourneesAPI = {
  getAll: () => api.get('/tournees'),
  getById: (id) => api.get(`/tournees/${id}`),
  create: (tourneeData) => api.post('/tournees', tourneeData),
  update: (id, tourneeData) => api.put(`/tournees/${id}`, tourneeData),
  delete: (id) => api.delete(`/tournees/${id}`),
}

// Notifications (à implémenter quand l'API sera disponible)
export const notificationsAPI = {
  getAll: () => api.get('/notifications'),
  getById: (id) => api.get(`/notifications/${id}`),
  markAsRead: (id) => api.patch(`/notifications/${id}/read`),
  delete: (id) => api.delete(`/notifications/${id}`),
}

// Réclamations (à implémenter quand l'API sera disponible)
export const reclamationsAPI = {
  getAll: () => api.get('/reclamations'),
  getById: (id) => api.get(`/reclamations/${id}`),
  create: (reclamationData) => api.post('/reclamations', reclamationData),
  update: (id, reclamationData) => api.put(`/reclamations/${id}`, reclamationData),
  delete: (id) => api.delete(`/reclamations/${id}`),
}

export default api 