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
  getStatistiques: () => api.get('/points-collecte/statistiques'),
  create: (pointData) => api.post('/points-collecte', pointData),
  update: (id, pointData) => api.put(`/points-collecte/${id}`, pointData),
  delete: (id) => api.delete(`/points-collecte/${id}`),
  updateNiveauRemplissage: (id, niveau) => 
    api.patch(`/points-collecte/${id}/niveau-remplissage?nouveauNiveau=${niveau}`),
  updateDerniereCollecte: (id) => api.patch(`/points-collecte/${id}/derniere-collecte`),
}

// Collectes
export const collectesAPI = {
  getAll: () => api.get('/collectes'),
  getById: (id) => api.get(`/collectes/${id}`),
  getByPointCollecte: (pointCollecteId) => api.get(`/collectes/point-collecte/${pointCollecteId}`),
  getByAgent: (agentId) => api.get(`/collectes/agent/${agentId}`),
  getByStatut: (statut) => api.get(`/collectes/statut/${statut}`),
  getByPeriode: (debut, fin) => api.get(`/collectes/periode?debut=${debut}&fin=${fin}`),
  getDuJour: () => api.get('/collectes/jour'),
  getDeLaSemaine: () => api.get('/collectes/semaine'),
  getDuMois: () => api.get('/collectes/mois'),
  getTop: () => api.get('/collectes/top'),
  getStatistiques: () => api.get('/collectes/statistiques'),
  create: (collecteData) => api.post('/collectes', collecteData),
  update: (id, collecteData) => api.put(`/collectes/${id}`, collecteData),
  delete: (id) => api.delete(`/collectes/${id}`),
  demarrer: (id) => api.patch(`/collectes/${id}/demarrer`),
  terminer: (id, data) => api.patch(`/collectes/${id}/terminer`, data),
  annuler: (id, data) => api.patch(`/collectes/${id}/annuler`, data),
  rechercher: (params) => api.get('/collectes/recherche', { params }),
}

// Tournées
export const tourneesAPI = {
  getAll: () => api.get('/tournees'),
  getById: (id) => api.get(`/tournees/${id}`),
  getByAgent: (agentId) => api.get(`/tournees/agent/${agentId}`),
  getByStatut: (statut) => api.get(`/tournees/statut/${statut}`),
  getByPeriode: (debut, fin) => api.get(`/tournees/periode?debut=${debut}&fin=${fin}`),
  getDuJour: () => api.get('/tournees/jour'),
  getDeLaSemaine: () => api.get('/tournees/semaine'),
  getFutures: () => api.get('/tournees/futures'),
  search: (keyword) => api.get(`/tournees/recherche?keyword=${keyword}`),
  getStatistiques: () => api.get('/tournees/statistiques'),
  create: (tourneeData) => api.post('/tournees', tourneeData),
  update: (id, tourneeData) => api.put(`/tournees/${id}`, tourneeData),
  delete: (id) => api.delete(`/tournees/${id}`),
  demarrer: (id) => api.patch(`/tournees/${id}/demarrer`),
  terminer: (id) => api.patch(`/tournees/${id}/terminer`),
  annuler: (id, data) => api.patch(`/tournees/${id}/annuler`, data),
  assignerAgent: (id, data) => api.patch(`/tournees/${id}/assigner-agent`, data),
}

// Notifications
export const notificationsAPI = {
  getAll: () => api.get('/notifications'),
  getById: (id) => api.get(`/notifications/${id}`),
  getByUtilisateur: (utilisateurId) => api.get(`/notifications/utilisateur/${utilisateurId}`),
  getNonLuesByUtilisateur: (utilisateurId) => api.get(`/notifications/utilisateur/${utilisateurId}/non-lues`),
  getByType: (type) => api.get(`/notifications/type/${type}`),
  getByStatut: (statut) => api.get(`/notifications/statut/${statut}`),
  getRecentes: () => api.get('/notifications/recentes'),
  getStatistiques: () => api.get('/notifications/statistiques'),
  getNombreNonLues: (utilisateurId) => api.get(`/notifications/utilisateur/${utilisateurId}/nombre-non-lues`),
  create: (notificationData) => api.post('/notifications', notificationData),
  createSysteme: (data) => api.post('/notifications/systeme', data),
  createAgents: (data) => api.post('/notifications/agents', data),
  marquerCommeLue: (id) => api.patch(`/notifications/${id}/marquer-lue`),
  marquerToutesCommeLues: (utilisateurId) => api.patch(`/notifications/utilisateur/${utilisateurId}/marquer-toutes-lues`),
  archiver: (id) => api.patch(`/notifications/${id}/archiver`),
  delete: (id) => api.delete(`/notifications/${id}`),
  deleteArchivees: (utilisateurId) => api.delete(`/notifications/utilisateur/${utilisateurId}/archivees`),
}

// Réclamations
export const reclamationsAPI = {
  getAll: () => api.get('/reclamations'),
  getById: (id) => api.get(`/reclamations/${id}`),
  getByUtilisateur: (utilisateurId) => api.get(`/reclamations/utilisateur/${utilisateurId}`),
  getByPointCollecte: (pointCollecteId) => api.get(`/reclamations/point-collecte/${pointCollecteId}`),
  getByType: (type) => api.get(`/reclamations/type/${type}`),
  getByStatut: (statut) => api.get(`/reclamations/statut/${statut}`),
  getByPriorite: (priorite) => api.get(`/reclamations/priorite/${priorite}`),
  getUrgentes: () => api.get('/reclamations/urgentes'),
  getOuvertes: () => api.get('/reclamations/ouvertes'),
  getRecentes: () => api.get('/reclamations/recentes'),
  getStatistiques: () => api.get('/reclamations/statistiques'),
  create: (reclamationData) => api.post('/reclamations', reclamationData),
  update: (id, reclamationData) => api.put(`/reclamations/${id}`, reclamationData),
  delete: (id) => api.delete(`/reclamations/${id}`),
  assignerAgent: (id, data) => api.patch(`/reclamations/${id}/assigner-agent`, data),
  repondre: (id, data) => api.patch(`/reclamations/${id}/repondre`, data),
  resoudre: (id, data) => api.patch(`/reclamations/${id}/resoudre`, data),
  fermer: (id) => api.patch(`/reclamations/${id}/fermer`),
}

// Géolocalisation
export const geolocalisationAPI = {
  getStatistiques: () => api.get('/geolocalisation/stats'),
  getPointsDansRayon: (lat, lon, rayon = 10) => api.get(`/geolocalisation/points-dans-rayon?lat=${lat}&lon=${lon}&rayonKm=${rayon}`),
  getPointLePlusProche: (lat, lon) => api.get(`/geolocalisation/point-le-plus-proche?lat=${lat}&lon=${lon}`),
  optimiserItineraire: (latDepart, lonDepart, pointIds) => api.post(`/geolocalisation/optimiser-itineraire?latDepart=${latDepart}&lonDepart=${lonDepart}`, pointIds),
  calculerDistance: (lat1, lon1, lat2, lon2) => api.get(`/geolocalisation/distance?lat1=${lat1}&lon1=${lon1}&lat2=${lat2}&lon2=${lon2}`),
  validerCoordonnees: (latitude, longitude) => api.get(`/geolocalisation/valider-coordonnees?latitude=${latitude}&longitude=${longitude}`),
  geocoderAdresse: (adresse) => api.get(`/geolocalisation/geocoder?adresse=${encodeURIComponent(adresse)}`),
}

// Export
export const exportAPI = {
  exportCollectesPDF: (dateDebut, dateFin) => api.get(`/export/collectes/pdf?dateDebut=${dateDebut}&dateFin=${dateFin}`, { responseType: 'blob' }),
  exportCollectesExcel: (dateDebut, dateFin) => api.get(`/export/collectes/excel?dateDebut=${dateDebut}&dateFin=${dateFin}`, { responseType: 'blob' }),
  exportTourneesPDF: (dateDebut, dateFin) => api.get(`/export/tournees/pdf?dateDebut=${dateDebut}&dateFin=${dateFin}`, { responseType: 'blob' }),
  exportTourneesExcel: (dateDebut, dateFin) => api.get(`/export/tournees/excel?dateDebut=${dateDebut}&dateFin=${dateFin}`, { responseType: 'blob' }),
  exportPointsCollectePDF: () => api.get('/export/points-collecte/pdf', { responseType: 'blob' }),
  exportPointsCollecteExcel: () => api.get('/export/points-collecte/excel', { responseType: 'blob' }),
  exportRapportCompletPDF: (dateDebut, dateFin) => api.get(`/export/rapport-complet/pdf?dateDebut=${dateDebut}&dateFin=${dateFin}`, { responseType: 'blob' }),
}

export default api 