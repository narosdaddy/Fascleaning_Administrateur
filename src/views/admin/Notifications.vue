<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Notifications</h1>
        <p class="text-gray-600">Gérez les notifications système</p>
      </div>
      <div class="flex items-center space-x-4">
        <button @click="markAllAsRead" class="btn-secondary">
          Tout marquer comme lu
        </button>
        <button @click="refreshNotifications" class="btn-primary">
          Actualiser
        </button>
      </div>
    </div>

    <!-- Filtres -->
    <div class="card">
      <div class="flex flex-col sm:flex-row gap-4">
        <div class="flex-1">
          <label class="block text-sm font-medium text-gray-700 mb-1">Recherche</label>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Rechercher dans les notifications..."
            class="input-field"
          />
        </div>
        <div class="sm:w-48">
          <label class="block text-sm font-medium text-gray-700 mb-1">Type</label>
          <select v-model="typeFilter" class="input-field">
            <option value="">Tous les types</option>
            <option value="TOURNEE_ASSIGNEE">Tournée assignée</option>
            <option value="PROBLEME_DETECTE">Problème détecté</option>
            <option value="RAPPEL">Rappel</option>
            <option value="SYSTEME">Système</option>
          </select>
        </div>
        <div class="sm:w-48">
          <label class="block text-sm font-medium text-gray-700 mb-1">Statut</label>
          <select v-model="statusFilter" class="input-field">
            <option value="">Tous les statuts</option>
            <option value="NON_LUE">Non lue</option>
            <option value="LUE">Lue</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Liste des notifications -->
    <div class="card">
      <div class="space-y-4">
        <div
          v-for="notification in filteredNotifications"
          :key="notification.id"
          :class="[
            'p-4 rounded-lg border transition-colors',
            notification.statut === 'NON_LUE' ? 'bg-blue-50 border-blue-200' : 'bg-white border-gray-200'
          ]"
        >
          <div class="flex items-start justify-between">
            <div class="flex items-start space-x-3">
              <div class="flex-shrink-0">
                <div :class="getNotificationIconClass(notification.type)">
                  <component :is="getNotificationIcon(notification.type)" class="w-5 h-5" />
                </div>
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center space-x-2">
                  <h4 class="text-sm font-medium text-gray-900">{{ notification.titre }}</h4>
                  <span v-if="notification.statut === 'NON_LUE'" class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    Nouveau
                  </span>
                </div>
                <p class="mt-1 text-sm text-gray-600">{{ notification.message }}</p>
                <div class="mt-2 flex items-center space-x-4 text-xs text-gray-500">
                  <span>{{ formatDate(notification.dateCreation) }}</span>
                  <span>{{ getTypeLabel(notification.type) }}</span>
                </div>
              </div>
            </div>
            <div class="flex items-center space-x-2">
              <button
                v-if="notification.statut === 'NON_LUE'"
                @click="markAsRead(notification.id)"
                class="text-blue-600 hover:text-blue-900"
                title="Marquer comme lu"
              >
                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </button>
              <button
                @click="deleteNotification(notification.id)"
                class="text-red-600 hover:text-red-900"
                title="Supprimer"
              >
                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- État vide -->
        <div v-if="filteredNotifications.length === 0" class="text-center py-12">
          <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-5 5v-5zM10.5 3.75a6 6 0 0 1 0 12h-9a6 6 0 0 1 0-12h9z"></path>
          </svg>
          <h3 class="mt-2 text-sm font-medium text-gray-900">Aucune notification</h3>
          <p class="mt-1 text-sm text-gray-500">
            {{ searchQuery || typeFilter || statusFilter ? 'Aucune notification ne correspond à vos critères.' : 'Vous n\'avez aucune notification pour le moment.' }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import { useToast } from 'vue-toastification'
import {
  BellIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  CheckCircleIcon
} from '@heroicons/vue/24/outline'

const toast = useToast()

// État
const notifications = ref([])
const searchQuery = ref('')
const typeFilter = ref('')
const statusFilter = ref('')

// Notifications de test
const mockNotifications = [
  {
    id: 1,
    titre: 'Nouvelle tournée assignée',
    message: 'Vous avez une nouvelle tournée planifiée pour demain matin.',
    type: 'TOURNEE_ASSIGNEE',
    statut: 'NON_LUE',
    dateCreation: new Date(Date.now() - 2 * 60 * 60 * 1000) // 2 heures ago
  },
  {
    id: 2,
    titre: 'Point de collecte plein',
    message: 'Le point de collecte Centre-Ville nécessite une collecte urgente.',
    type: 'PROBLEME_DETECTE',
    statut: 'NON_LUE',
    dateCreation: new Date(Date.now() - 4 * 60 * 60 * 1000) // 4 heures ago
  },
  {
    id: 3,
    titre: 'Rappel collecte',
    message: 'N\'oubliez pas de sortir vos poubelles demain.',
    type: 'RAPPEL',
    statut: 'LUE',
    dateCreation: new Date(Date.now() - 6 * 60 * 60 * 1000) // 6 heures ago
  },
  {
    id: 4,
    titre: 'Mise à jour système',
    message: 'Le système a été mis à jour avec succès.',
    type: 'SYSTEME',
    statut: 'LUE',
    dateCreation: new Date(Date.now() - 24 * 60 * 60 * 1000) // 1 jour ago
  }
]

// Computed
const filteredNotifications = computed(() => {
  let filtered = notifications.value

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(notification =>
      notification.titre.toLowerCase().includes(query) ||
      notification.message.toLowerCase().includes(query)
    )
  }

  if (typeFilter.value) {
    filtered = filtered.filter(notification => notification.type === typeFilter.value)
  }

  if (statusFilter.value) {
    filtered = filtered.filter(notification => notification.statut === statusFilter.value)
  }

  return filtered.sort((a, b) => new Date(b.dateCreation) - new Date(a.dateCreation))
})

// Méthodes
const loadNotifications = () => {
  // Simuler le chargement des notifications
  notifications.value = [...mockNotifications]
}

const getTypeLabel = (type) => {
  const labels = {
    'TOURNEE_ASSIGNEE': 'Tournée',
    'PROBLEME_DETECTE': 'Problème',
    'RAPPEL': 'Rappel',
    'SYSTEME': 'Système'
  }
  return labels[type] || type
}

const getNotificationIcon = (type) => {
  const icons = {
    'TOURNEE_ASSIGNEE': CheckCircleIcon,
    'PROBLEME_DETECTE': ExclamationTriangleIcon,
    'RAPPEL': BellIcon,
    'SYSTEME': InformationCircleIcon
  }
  return icons[type] || BellIcon
}

const getNotificationIconClass = (type) => {
  const classes = {
    'TOURNEE_ASSIGNEE': 'w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center text-green-600',
    'PROBLEME_DETECTE': 'w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center text-red-600',
    'RAPPEL': 'w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center text-yellow-600',
    'SYSTEME': 'w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600'
  }
  return classes[type] || 'w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600'
}

const formatDate = (date) => {
  return format(new Date(date), 'dd/MM/yyyy à HH:mm', { locale: fr })
}

const markAsRead = async (notificationId) => {
  try {
    // Simuler l'appel API
    const notification = notifications.value.find(n => n.id === notificationId)
    if (notification) {
      notification.statut = 'LUE'
    }
    toast.success('Notification marquée comme lue')
  } catch (error) {
    toast.error('Erreur lors de la mise à jour')
  }
}

const markAllAsRead = async () => {
  try {
    // Simuler l'appel API
    notifications.value.forEach(notification => {
      notification.statut = 'LUE'
    })
    toast.success('Toutes les notifications ont été marquées comme lues')
  } catch (error) {
    toast.error('Erreur lors de la mise à jour')
  }
}

const deleteNotification = async (notificationId) => {
  if (!confirm('Êtes-vous sûr de vouloir supprimer cette notification ?')) {
    return
  }

  try {
    // Simuler l'appel API
    notifications.value = notifications.value.filter(n => n.id !== notificationId)
    toast.success('Notification supprimée')
  } catch (error) {
    toast.error('Erreur lors de la suppression')
  }
}

const refreshNotifications = () => {
  loadNotifications()
  toast.success('Notifications actualisées')
}

// Lifecycle
onMounted(() => {
  loadNotifications()
})
</script> 