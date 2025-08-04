<template>
  <div class="min-h-screen bg-gray-50 flex">
    <!-- Sidebar bleue moderne -->
    <div class="w-64 bg-blue-600 shadow-xl flex-shrink-0 border-r-4 border-red-500">
      <!-- Logo -->
      <div class="flex items-center justify-center h-16 bg-blue-700">
        <div class="flex items-center space-x-3">
          <svg class="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
          </svg>
          <span class="text-white font-bold text-xl">FastCleaning</span>
        </div>
      </div>

      <!-- Navigation -->
      <nav class="mt-8 px-4">
        <div class="space-y-1">
          <router-link
            v-for="item in navigationItems"
            :key="item.name"
            :to="item.href"
            :class="[
              'flex items-center px-4 py-3 text-white text-sm font-medium rounded-lg transition-colors duration-200',
              $route.name === item.name 
                ? 'bg-blue-500 text-white shadow-lg' 
                : 'text-blue-100 hover:bg-blue-500 hover:text-white'
            ]"
          >
            <component :is="item.icon" class="h-5 w-5 mr-3" />
            {{ item.label }}
          </router-link>
        </div>
      </nav>

      <!-- Liens sociaux en bas -->
      <div class="absolute bottom-8 left-0 right-0 px-4">
        <div class="flex justify-center space-x-4">
          <a href="#" class="text-blue-200 hover:text-white text-xs transition-colors">Facebook</a>
          <a href="#" class="text-blue-200 hover:text-white text-xs transition-colors">Twitter</a>
          <a href="#" class="text-blue-200 hover:text-white text-xs transition-colors">Google</a>
        </div>
      </div>
    </div>

    <!-- Contenu principal -->
    <div class="flex-1 border-l-4 border-green-500">
      <!-- Header moderne -->
      <header class="bg-white shadow-sm border-b border-gray-200">
        <div class="flex items-center justify-between h-16 px-6">
          <!-- Titre de la page -->
          <div class="flex-1">
            <h1 class="text-2xl font-bold text-gray-900">
              {{ currentPageTitle }}
            </h1>
          </div>

          <!-- Actions du header -->
          <div class="flex items-center space-x-4">
            <!-- Indicateur WebSocket -->
            <div class="flex items-center space-x-2">
              <div 
                :class="[
                  'w-3 h-3 rounded-full',
                  webSocketConnected ? 'bg-green-500' : 'bg-red-500'
                ]"
                :title="webSocketConnected ? 'WebSocket connecté' : 'WebSocket déconnecté'"
              ></div>
              <span class="text-xs text-gray-500">
                {{ webSocketConnected ? 'En ligne' : 'Hors ligne' }}
              </span>
            </div>

            <!-- Notifications -->
            <NotificationBell />

            <!-- Recherche -->
            <button class="p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-full">
              <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </button>

            <!-- Menu utilisateur -->
            <div class="relative">
              <button
                @click="userMenuOpen = !userMenuOpen"
                class="flex items-center space-x-3 p-2 rounded-full hover:bg-gray-100"
              >
                <div class="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <span class="text-white font-medium text-sm">
                    {{ userInitials }}
                  </span>
                </div>
                <svg class="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>

              <!-- Dropdown menu -->
              <div
                v-if="userMenuOpen"
                class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-1 z-50 border border-gray-200"
              >
                <router-link
                  to="/profile"
                  class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  @click="userMenuOpen = false"
                >
                  Mon profil
                </router-link>
                <button
                  @click="logout"
                  class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Déconnexion
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <!-- Contenu de la page -->
      <main class="py-6 px-6">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import webSocketService from '@/services/websocket'
import NotificationBell from '@/components/NotificationBell.vue'
import {
  HomeIcon,
  UsersIcon,
  MapPinIcon,
  TruckIcon,
  ChartBarIcon,
  BellIcon,
  CogIcon,
  ClipboardDocumentListIcon,
  DocumentTextIcon,
  MapIcon
} from '@heroicons/vue/24/outline'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const sidebarOpen = ref(true) // Visible par défaut
const userMenuOpen = ref(false)
const webSocketConnected = ref(false)

// Navigation items
const navigationItems = [
  { name: 'Dashboard', href: '/dashboard', label: 'Tableau de bord', icon: HomeIcon },
  { name: 'Users', href: '/users', label: 'Utilisateurs', icon: UsersIcon },
  { name: 'PointsCollecte', href: '/points-collecte', label: 'Points de collecte', icon: MapPinIcon },
  { name: 'Map', href: '/map', label: 'Cartographie', icon: MapIcon },
  { name: 'Tournees', href: '/tournees', label: 'Tournées', icon: TruckIcon },
  { name: 'Collectes', href: '/collectes', label: 'Collectes', icon: ClipboardDocumentListIcon },
  { name: 'Statistics', href: '/statistics', label: 'Statistiques', icon: ChartBarIcon },
  { name: 'Notifications', href: '/notifications', label: 'Notifications', icon: BellIcon },
]

// Computed properties
const currentPageTitle = computed(() => {
  const currentItem = navigationItems.find(item => item.name === route.name)
  return currentItem ? currentItem.label : 'Administration'
})

const userInitials = computed(() => {
  const user = authStore.user
  if (!user) return 'U'
  return `${user.prenom?.charAt(0) || ''}${user.nom?.charAt(0) || ''}`.toUpperCase()
})

// Methods
const logout = () => {
  authStore.logout()
  router.push('/login')
  userMenuOpen.value = false
}

// Event listeners
const handleClickOutside = (event) => {
  if (userMenuOpen.value && !event.target.closest('.relative')) {
    userMenuOpen.value = false
  }
}

// Lifecycle
onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  // S'assurer que la sidebar soit visible sur desktop
  if (window.innerWidth >= 1024) {
    sidebarOpen.value = true
  }
  
  // Surveiller l'état de la connexion WebSocket
  const checkWebSocketStatus = () => {
    webSocketConnected.value = webSocketService.isConnected()
  }
  
  // Vérifier le statut toutes les 2 secondes
  const interval = setInterval(checkWebSocketStatus, 2000)
  
  // Nettoyer l'intervalle lors du démontage
  onUnmounted(() => {
    clearInterval(interval)
  })
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script> 