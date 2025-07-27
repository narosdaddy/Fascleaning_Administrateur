<template>
  <div class="space-y-6">
    <!-- Carte principale blanche -->
    <div class="bg-white rounded-xl shadow-lg p-6">
      <!-- En-tête du tableau de bord -->
      <div class="flex items-center justify-between mb-6">
        <div>
          <p class="text-gray-600 mt-1">{{ stats.totalUsers }} utilisateurs, {{ stats.totalPoints }} points de collecte</p>
        </div>
        <div class="flex items-center space-x-4">
          <span class="text-sm text-gray-500">
            Dernière mise à jour : {{ lastUpdate }}
          </span>
          <button
            @click="refreshData"
            class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
            :disabled="isLoading"
          >
            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
            </svg>
            <span>Actualiser</span>
          </button>
        </div>
      </div>

      <!-- Cartes de statistiques -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <!-- Total utilisateurs -->
        <div class="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border border-blue-200">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-blue-600">Total utilisateurs</p>
              <p class="text-3xl font-bold text-blue-900">{{ stats.totalUsers }}</p>
              <p class="text-sm text-blue-600 mt-1">+{{ stats.newUsersThisMonth }} ce mois</p>
            </div>
            <div class="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"></path>
              </svg>
            </div>
          </div>
        </div>

        <!-- Points de collecte -->
        <div class="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl border border-green-200">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-green-600">Points de collecte</p>
              <p class="text-3xl font-bold text-green-900">{{ stats.totalPoints }}</p>
              <p class="text-sm text-green-600 mt-1">{{ stats.pointsNeedingCollection }} nécessitent collecte</p>
            </div>
            <div class="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
            </div>
          </div>
        </div>

        <!-- Collectes du jour -->
        <div class="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl border border-purple-200">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-purple-600">Collectes aujourd'hui</p>
              <p class="text-3xl font-bold text-purple-900">{{ stats.collectionsToday }}</p>
              <p class="text-sm text-purple-600 mt-1">{{ stats.collectionsCompleted }} terminées</p>
            </div>
            <div class="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
              </svg>
            </div>
          </div>
        </div>

        <!-- Tournées actives -->
        <div class="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl border border-orange-200">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-orange-600">Tournées actives</p>
              <p class="text-3xl font-bold text-orange-900">{{ stats.activeTours }}</p>
              <p class="text-sm text-orange-600 mt-1">{{ stats.toursPlanned }} planifiées</p>
            </div>
            <div class="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3a4 4 0 118 0v4m-4 6v6m-4-6h8m-8 6h8"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Graphiques et tableaux -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <!-- Graphique des collectes -->
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">Évolution des collectes</h3>
          <div class="h-64">
            <canvas ref="collectionsChart"></canvas>
          </div>
        </div>

        <!-- Répartition des points de collecte -->
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">Répartition par type de déchet</h3>
          <div class="h-64">
            <canvas ref="pointsChart"></canvas>
          </div>
        </div>
      </div>

      <!-- Activité récente -->
      <div>
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Activité récente</h3>
        <div class="space-y-4">
          <div
            v-for="activity in recentActivity"
            :key="activity.id"
            class="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg"
          >
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <component :is="activity.icon" class="w-4 h-4 text-blue-600" />
              </div>
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-gray-900">{{ activity.title }}</p>
              <p class="text-sm text-gray-500">{{ activity.description }}</p>
            </div>
            <div class="flex-shrink-0">
              <span class="text-sm text-gray-400">{{ activity.time }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import { Chart, registerables } from 'chart.js'
import { useToast } from 'vue-toastification'
import { usersAPI, pointsCollecteAPI } from '@/services/api'
import {
  UserIcon,
  MapPinIcon,
  TruckIcon,
  BellIcon
} from '@heroicons/vue/24/outline'

// Enregistrer les composants Chart.js
Chart.register(...registerables)

const toast = useToast()

// Références pour les graphiques
const collectionsChart = ref(null)
const pointsChart = ref(null)

// État
const isLoading = ref(false)
const stats = ref({
  totalUsers: 0,
  newUsersThisMonth: 0,
  totalPoints: 0,
  pointsNeedingCollection: 0,
  collectionsToday: 0,
  collectionsCompleted: 0,
  activeTours: 0,
  toursPlanned: 0
})

const recentActivity = ref([
  {
    id: 1,
    title: 'Nouvelle collecte terminée',
    description: 'Point de collecte Centre-Ville - 750kg collectés',
    time: 'Il y a 2 heures',
    icon: TruckIcon
  },
  {
    id: 2,
    title: 'Point de collecte plein',
    description: 'Point Organique Marché nécessite une collecte urgente',
    time: 'Il y a 4 heures',
    icon: MapPinIcon
  },
  {
    id: 3,
    title: 'Nouvel utilisateur inscrit',
    description: 'Agent Dupont Jean a rejoint l\'équipe',
    time: 'Il y a 6 heures',
    icon: UserIcon
  },
  {
    id: 4,
    title: 'Notification système',
    description: 'Mise à jour automatique des statistiques',
    time: 'Il y a 8 heures',
    icon: BellIcon
  }
])

// Computed
const lastUpdate = computed(() => {
  return format(new Date(), 'dd MMMM yyyy à HH:mm', { locale: fr })
})

// Méthodes
const loadStats = async () => {
  try {
    isLoading.value = true

    // Charger les statistiques des utilisateurs
    const usersResponse = await usersAPI.getAll()
    const users = usersResponse.data

    // Charger les points de collecte
    const pointsResponse = await pointsCollecteAPI.getAll()
    const points = pointsResponse.data

    // Charger les points nécessitant une collecte
    const pointsNeedingResponse = await pointsCollecteAPI.getNecessitantCollecte()
    const pointsNeeding = pointsNeedingResponse.data

    // Calculer les statistiques
    stats.value = {
      totalUsers: users.length,
      newUsersThisMonth: Math.floor(Math.random() * 10) + 1, // Simulation
      totalPoints: points.length,
      pointsNeedingCollection: pointsNeeding.length,
      collectionsToday: Math.floor(Math.random() * 20) + 5, // Simulation
      collectionsCompleted: Math.floor(Math.random() * 15) + 3, // Simulation
      activeTours: Math.floor(Math.random() * 5) + 1, // Simulation
      toursPlanned: Math.floor(Math.random() * 8) + 2 // Simulation
    }

  } catch (error) {
    toast.error('Erreur lors du chargement des statistiques')
  } finally {
    isLoading.value = false
  }
}

const createCharts = () => {
  // Graphique des collectes
  const collectionsCtx = collectionsChart.value?.getContext('2d')
  if (collectionsCtx) {
    new Chart(collectionsCtx, {
      type: 'line',
      data: {
        labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
        datasets: [{
          label: 'Collectes (kg)',
          data: [1200, 1900, 1500, 2100, 1800, 1400, 1600],
          borderColor: 'rgb(59, 130, 246)',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    })
  }

  // Graphique des points de collecte
  const pointsCtx = pointsChart.value?.getContext('2d')
  if (pointsCtx) {
    new Chart(pointsCtx, {
      type: 'doughnut',
      data: {
        labels: ['Ordures ménagères', 'Recyclage', 'Verre', 'Organique', 'Dangereux'],
        datasets: [{
          data: [35, 25, 15, 20, 5],
          backgroundColor: [
            '#3B82F6',
            '#10B981',
            '#F59E0B',
            '#8B5CF6',
            '#EF4444'
          ]
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom'
          }
        }
      }
    })
  }
}

const refreshData = async () => {
  await loadStats()
  toast.success('Données actualisées')
}

// Lifecycle
onMounted(async () => {
  await loadStats()
  createCharts()
})
</script> 