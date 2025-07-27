import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useToast } from 'vue-toastification'
import api from '@/services/api'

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
    // Supprimer les données de session
    token.value = null
    user.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    
    // Supprimer le header d'autorisation
    delete api.defaults.headers.common['Authorization']
    
    toast.success('Déconnexion réussie')
  }

  const checkAuth = () => {
    const storedToken = localStorage.getItem('token')
    const storedUser = localStorage.getItem('user')
    
    if (storedToken && storedUser) {
      try {
        const userData = JSON.parse(storedUser)
        token.value = storedToken
        user.value = userData
        api.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`
        return true
      } catch (e) {
        // Si erreur de parsing, nettoyer le localStorage
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        token.value = null
        user.value = null
        delete api.defaults.headers.common['Authorization']
        return false
      }
    } else {
      // Nettoyer l'état si pas de données
      token.value = null
      user.value = null
      delete api.defaults.headers.common['Authorization']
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
    updateProfile
  }
}) 