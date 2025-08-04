import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useToast } from 'vue-toastification'
import api from '@/services/api'
import webSocketService from '@/services/websocket'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('token') || null)
  const isLoading = ref(false)

  const toast = useToast()

  // Computed properties
  const isAuthenticated = computed(() => !!token.value)
  const isAdmin = computed(() => user.value?.role === 'ADMIN')
  const isAgent = computed(() => user.value?.role === 'AGENT')
  const isClient = computed(() => user.value?.role === 'CLIENT')

  // Actions
  const login = async (credentials) => {
    try {
      isLoading.value = true
      const response = await api.post('/auth/login', credentials)
      
      const { token: authToken, user: userData } = response.data
      
      // Stocker le token et les données utilisateur
      token.value = authToken
      user.value = userData
      localStorage.setItem('token', authToken)
      localStorage.setItem('user', JSON.stringify(userData))
      
      // Configurer le token pour les futures requêtes
      api.defaults.headers.common['Authorization'] = `Bearer ${authToken}`
      
      // Se connecter au WebSocket
      try {
        await webSocketService.connect(userData.id)
        console.log('WebSocket connecté avec succès')
      } catch (error) {
        console.error('Erreur de connexion WebSocket:', error)
      }
      
      toast.success('Connexion réussie !')
      return true
    } catch (error) {
      const message = error.response?.data || 'Erreur de connexion'
      toast.error(message)
      return false
    } finally {
      isLoading.value = false
    }
  }

  const register = async (userData) => {
    try {
      isLoading.value = true
      const response = await api.post('/auth/register', userData)
      
      const { token: authToken, user: newUser } = response.data
      
      // Stocker le token et les données utilisateur
      token.value = authToken
      user.value = newUser
      localStorage.setItem('token', authToken)
      localStorage.setItem('user', JSON.stringify(newUser))
      
      // Configurer le token pour les futures requêtes
      api.defaults.headers.common['Authorization'] = `Bearer ${authToken}`
      
      toast.success('Inscription réussie !')
      return true
    } catch (error) {
      const message = error.response?.data || 'Erreur d\'inscription'
      toast.error(message)
      return false
    } finally {
      isLoading.value = false
    }
  }

  const logout = () => {
    // Se déconnecter du WebSocket
    webSocketService.disconnect()
    
    // Supprimer les données de session
    token.value = null
    user.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    
    // Supprimer le header d'autorisation
    delete api.defaults.headers.common['Authorization']
    
    console.log('Déconnexion effectuée - localStorage nettoyé')
    toast.success('Déconnexion réussie')
  }

  const clearStorage = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    token.value = null
    user.value = null
    delete api.defaults.headers.common['Authorization']
    console.log('Storage forcément nettoyé')
  }

  const checkAuth = () => {
    const storedToken = localStorage.getItem('token')
    const storedUser = localStorage.getItem('user')
    
    console.log('🔍 Vérification d\'authentification...')
    console.log('Token présent:', !!storedToken)
    console.log('User présent:', !!storedUser)
    
    if (storedToken && storedUser) {
      try {
        // Vérification basique du token (présence, format)
        const userData = JSON.parse(storedUser)
        
        // Vérifier que le token a un format valide (3 parties séparées par des points)
        if (!storedToken.includes('.') || storedToken.split('.').length !== 3) {
          console.log('❌ Token invalide (format incorrect), déconnexion...')
          logout()
          return false
        }
        
        // Vérifier l'expiration du token JWT
        try {
          const payload = JSON.parse(atob(storedToken.split('.')[1]))
          if (payload.exp && Date.now() >= payload.exp * 1000) {
            // Token expiré
            console.log('❌ Token expiré, déconnexion...')
            logout()
            return false
          }
        } catch (jwtError) {
          console.log('❌ Erreur de décodage JWT, déconnexion...', jwtError)
          logout()
          return false
        }
        
        // Vérifier que les données utilisateur sont valides
        if (!userData.id || !userData.username || !userData.role) {
          console.log('❌ Données utilisateur invalides, déconnexion...')
          logout()
          return false
        }
        
        token.value = storedToken
        user.value = userData
        api.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`
        
        console.log('✅ Authentification valide pour:', userData.username, 'Role:', userData.role)
        return true
      } catch (e) {
        // Si erreur de parsing, nettoyer le localStorage
        console.log('❌ Erreur de parsing du token, déconnexion...', e)
        logout()
        return false
      }
    } else {
      // Nettoyer l'état si pas de données (sans déconnexion automatique)
      console.log('ℹ️ Aucun token ou utilisateur trouvé dans le localStorage')
      return false
    }
  }

  const updateProfile = async (profileData) => {
    try {
      isLoading.value = true
      const response = await api.put(`/utilisateurs/${user.value.id}`, profileData)
      
      user.value = response.data
      localStorage.setItem('user', JSON.stringify(response.data))
      
      toast.success('Profil mis à jour avec succès !')
      return true
    } catch (error) {
      const message = error.response?.data || 'Erreur lors de la mise à jour du profil'
      toast.error(message)
      return false
    } finally {
      isLoading.value = false
    }
  }

  return {
    // State
    user,
    token,
    isLoading,
    
    // Computed
    isAuthenticated,
    isAdmin,
    isAgent,
    isClient,
    
    // Actions
    login,
    register,
    logout,
    checkAuth,
    updateProfile,
    clearStorage
  }
}) 