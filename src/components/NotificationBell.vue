<template>
  <div class="relative">
    <!-- Bouton de notification -->
    <button 
      @click="toggleNotifications"
      class="p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-full relative"
    >
      <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-5 5v-5zM10.5 3.75a6 6 0 0 1 0 12h-9a6 6 0 0 1 0-12h9z"></path>
      </svg>
      
      <!-- Indicateur de nouvelles notifications -->
      <div 
        v-if="unreadCount > 0"
        class="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center"
      >
        {{ unreadCount > 9 ? '9+' : unreadCount }}
      </div>
    </button>

    <!-- Panneau des notifications -->
    <div 
      v-if="showNotifications"
      class="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50"
    >
      <div class="p-4 border-b border-gray-200">
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-medium text-gray-900">Notifications</h3>
          <button 
            @click="markAllAsRead"
            class="text-sm text-blue-600 hover:text-blue-800"
          >
            Tout marquer comme lu
          </button>
        </div>
      </div>

      <div class="max-h-96 overflow-y-auto">
        <div v-if="notifications.length === 0" class="p-4 text-center text-gray-500">
          Aucune notification
        </div>
        
        <div 
          v-for="notification in notifications" 
          :key="notification.id"
          class="p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
          @click="handleNotificationClick(notification)"
        >
          <div class="flex items-start space-x-3">
            <div class="flex-shrink-0">
              <div 
                :class="[
                  'w-2 h-2 rounded-full mt-2',
                  notification.statut === 'NON_LUE' ? 'bg-blue-500' : 'bg-gray-300'
                ]"
              ></div>
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-gray-900">
                {{ notification.titre }}
              </p>
              <p class="text-sm text-gray-500 mt-1">
                {{ notification.message }}
              </p>
              <p class="text-xs text-gray-400 mt-2">
                {{ formatDate(notification.dateCreation) }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div class="p-4 border-t border-gray-200">
        <router-link 
          to="/notifications"
          class="text-sm text-blue-600 hover:text-blue-800"
          @click="showNotifications = false"
        >
          Voir toutes les notifications
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import { useToast } from 'vue-toastification'
import { notificationsAPI } from '@/services/api'
import webSocketService from '@/services/websocket'

const toast = useToast()

// État
const showNotifications = ref(false)
const notifications = ref([])
const loading = ref(false)

// Computed
const unreadCount = computed(() => {
  return notifications.value.filter(n => n.statut === 'NON_LUE').length
})

// Méthodes
const loadNotifications = async () => {
  try {
    loading.value = true
    const response = await notificationsAPI.getRecentes()
    notifications.value = response.data || []
  } catch (error) {
    console.error('Erreur lors du chargement des notifications:', error)
  } finally {
    loading.value = false
  }
}

const toggleNotifications = () => {
  showNotifications.value = !showNotifications.value
  if (showNotifications.value) {
    loadNotifications()
  }
}

const handleNotificationClick = async (notification) => {
  if (notification.statut === 'NON_LUE') {
    try {
      await notificationsAPI.marquerCommeLue(notification.id)
      notification.statut = 'LUE'
    } catch (error) {
      console.error('Erreur lors du marquage comme lu:', error)
    }
  }
  
  // Si la notification a un lien, naviguer vers ce lien
  if (notification.lien) {
    // TODO: Implémenter la navigation
    console.log('Navigation vers:', notification.lien)
  }
}

const markAllAsRead = async () => {
  try {
    await notificationsAPI.marquerToutesCommeLues()
    notifications.value.forEach(n => n.statut = 'LUE')
    toast.success('Toutes les notifications marquées comme lues')
  } catch (error) {
    console.error('Erreur lors du marquage comme lu:', error)
    toast.error('Erreur lors du marquage comme lu')
  }
}

const handleClickOutside = (event) => {
  if (showNotifications.value && !event.target.closest('.relative')) {
    showNotifications.value = false
  }
}

const handleNewNotification = (event) => {
  const notification = event.detail
  // Ajouter la nouvelle notification en haut de la liste
  notifications.value.unshift(notification)
  // Limiter à 10 notifications
  if (notifications.value.length > 10) {
    notifications.value = notifications.value.slice(0, 10)
  }
}

// Utilitaires
const formatDate = (dateString) => {
  if (!dateString) return ''
  return format(new Date(dateString), 'dd/MM/yyyy à HH:mm', { locale: fr })
}

// Lifecycle
onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  window.addEventListener('notification-received', handleNewNotification)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  window.removeEventListener('notification-received', handleNewNotification)
})
</script> 