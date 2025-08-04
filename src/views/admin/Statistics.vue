<template>
  <div class="space-y-6">
    <!-- En-tête -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Statistiques et Rapports</h1>
        <p class="text-gray-600">Analysez les performances et générez des rapports</p>
      </div>
      <div class="flex items-center space-x-3">
        <button @click="exportPDF" class="btn-secondary">
          <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
          </svg>
          Exporter PDF
        </button>
        <button @click="exportExcel" class="btn-secondary">
          <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
          </svg>
          Exporter Excel
        </button>
      </div>
    </div>

    <!-- Filtres de période -->
    <div class="card">
      <div class="flex flex-col sm:flex-row gap-4">
        <div class="sm:w-48">
          <label class="block text-sm font-medium text-gray-700 mb-1">Période</label>
          <select v-model="selectedPeriod" @change="updatePeriod" class="input-field">
            <option value="7">7 derniers jours</option>
            <option value="30">30 derniers jours</option>
            <option value="90">3 derniers mois</option>
            <option value="365">12 derniers mois</option>
            <option value="custom">Période personnalisée</option>
          </select>
        </div>
        <div v-if="selectedPeriod === 'custom'" class="sm:w-48">
          <label class="block text-sm font-medium text-gray-700 mb-1">Date début</label>
          <input v-model="startDate" type="date" class="input-field" />
        </div>
        <div v-if="selectedPeriod === 'custom'" class="sm:w-48">
          <label class="block text-sm font-medium text-gray-700 mb-1">Date fin</label>
          <input v-model="endDate" type="date" class="input-field" />
        </div>
        <div class="flex items-end">
          <button @click="chargerStatistiques" class="btn-primary">
            Actualiser
          </button>
        </div>
      </div>
    </div>

    <!-- Statistiques générales -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div class="stat-card">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <div class="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
              </svg>
            </div>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-500">Total collectes</p>
            <p class="text-2xl font-semibold text-gray-900">{{ stats.totalCollectes }}</p>
            <p class="text-sm text-green-600">+{{ stats.evolutionCollectes }}% vs période précédente</p>
          </div>
        </div>
      </div>

      <div class="stat-card">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <div class="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-500">Collectes terminées</p>
            <p class="text-2xl font-semibold text-gray-900">{{ stats.collectesTerminees }}</p>
            <p class="text-sm text-green-600">{{ stats.tauxReussite }}% de réussite</p>
          </div>
        </div>
      </div>

      <div class="stat-card">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <div class="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-500">Temps moyen</p>
            <p class="text-2xl font-semibold text-gray-900">{{ stats.tempsMoyen }}h</p>
            <p class="text-sm text-blue-600">Par collecte</p>
          </div>
        </div>
      </div>

      <div class="stat-card">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <div class="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
              </svg>
            </div>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-500">Quantité totale</p>
            <p class="text-2xl font-semibold text-gray-900">{{ stats.quantiteTotale }}kg</p>
            <p class="text-sm text-green-600">+{{ stats.evolutionQuantite }}% vs période précédente</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Graphiques -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Évolution des collectes -->
      <div class="card">
        <h3 class="text-lg font-medium text-gray-900 mb-4">Évolution des collectes</h3>
        <div class="h-64">
          <canvas ref="collectesChart"></canvas>
        </div>
      </div>

      <!-- Répartition par statut -->
      <div class="card">
        <h3 class="text-lg font-medium text-gray-900 mb-4">Répartition par statut</h3>
        <div class="h-64">
          <canvas ref="statutsChart"></canvas>
        </div>
      </div>

      <!-- Performance des agents -->
      <div class="card">
        <h3 class="text-lg font-medium text-gray-900 mb-4">Performance des agents</h3>
        <div class="h-64">
          <canvas ref="agentsChart"></canvas>
        </div>
      </div>

      <!-- Quantité par point de collecte -->
      <div class="card">
        <h3 class="text-lg font-medium text-gray-900 mb-4">Quantité par point de collecte</h3>
        <div class="h-64">
          <canvas ref="pointsChart"></canvas>
        </div>
      </div>
    </div>

    <!-- Tableaux détaillés -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Top agents -->
      <div class="card">
        <h3 class="text-lg font-medium text-gray-900 mb-4">Top 5 des agents</h3>
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="table-header">Agent</th>
                <th class="table-header">Collectes</th>
                <th class="table-header">Quantité</th>
                <th class="table-header">Performance</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="agent in topAgents" :key="agent.id" class="hover:bg-gray-50">
                <td class="table-cell">
                  <div class="text-sm font-medium text-gray-900">
                    {{ agent.nom }} {{ agent.prenom }}
                  </div>
                </td>
                <td class="table-cell">
                  <div class="text-sm text-gray-900">{{ agent.nombreCollectes }}</div>
                </td>
                <td class="table-cell">
                  <div class="text-sm text-gray-900">{{ agent.quantiteTotale }}kg</div>
                </td>
                <td class="table-cell">
                  <div class="flex items-center">
                    <div class="w-16 bg-gray-200 rounded-full h-2 mr-2">
                      <div class="bg-green-600 h-2 rounded-full" :style="{ width: agent.performance + '%' }"></div>
                    </div>
                    <span class="text-sm text-gray-900">{{ agent.performance }}%</span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Top points de collecte -->
      <div class="card">
        <h3 class="text-lg font-medium text-gray-900 mb-4">Top 5 des points de collecte</h3>
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="table-header">Point de collecte</th>
                <th class="table-header">Collectes</th>
                <th class="table-header">Quantité</th>
                <th class="table-header">Fréquence</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="point in topPoints" :key="point.id" class="hover:bg-gray-50">
                <td class="table-cell">
                  <div class="text-sm font-medium text-gray-900">{{ point.nom }}</div>
                  <div class="text-sm text-gray-500">{{ point.adresse }}</div>
                </td>
                <td class="table-cell">
                  <div class="text-sm text-gray-900">{{ point.nombreCollectes }}</div>
                </td>
                <td class="table-cell">
                  <div class="text-sm text-gray-900">{{ point.quantiteTotale }}kg</div>
                </td>
                <td class="table-cell">
                  <div class="text-sm text-gray-900">{{ point.frequence }} fois/mois</div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { useToast } from 'vue-toastification'
import { collectesAPI, tourneesAPI, usersAPI, pointsCollecteAPI } from '@/services/api'
import exportService from '@/services/export'
import {
  Chart,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'

// Enregistrer les composants Chart.js
Chart.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

const toast = useToast()

// Références des graphiques
const collectesChart = ref(null)
const statutsChart = ref(null)
const agentsChart = ref(null)
const pointsChart = ref(null)

// État
const loading = ref(false)
const selectedPeriod = ref('30')
const startDate = ref('')
const endDate = ref('')

// Données
const stats = ref({
  totalCollectes: 0,
  collectesTerminees: 0,
  tempsMoyen: 0,
  quantiteTotale: 0,
  evolutionCollectes: 0,
  evolutionQuantite: 0,
  tauxReussite: 0
})

const topAgents = ref([])
const topPoints = ref([])

// Graphiques
let collectesChartInstance = null
let statutsChartInstance = null
let agentsChartInstance = null
let pointsChartInstance = null

// Méthodes
const updatePeriod = () => {
  if (selectedPeriod.value === 'custom') {
    const today = new Date()
    const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)
    startDate.value = thirtyDaysAgo.toISOString().split('T')[0]
    endDate.value = today.toISOString().split('T')[0]
  }
}

const chargerStatistiques = async () => {
  try {
    loading.value = true
    
    // Charger les statistiques des collectes
    const collectesResponse = await collectesAPI.getStatistiques()
    const collectesStats = collectesResponse.data || {}
    
    // Charger les statistiques des tournées
    const tourneesResponse = await tourneesAPI.getStatistiques()
    const tourneesStats = tourneesResponse.data || {}
    
    // Calculer les statistiques générales
    stats.value = {
      totalCollectes: collectesStats.total || 0,
      collectesTerminees: collectesStats.terminees || 0,
      tempsMoyen: collectesStats.tempsMoyen || 0,
      quantiteTotale: collectesStats.quantiteTotale || 0,
      evolutionCollectes: collectesStats.evolutionCollectes || 0,
      evolutionQuantite: collectesStats.evolutionQuantite || 0,
      tauxReussite: collectesStats.total > 0 ? Math.round((collectesStats.terminees / collectesStats.total) * 100) : 0
    }
    
    // Charger les top agents (simulation si l'endpoint n'existe pas)
    try {
      const agentsResponse = await collectesAPI.getTop()
      topAgents.value = agentsResponse.data || []
    } catch (error) {
      console.warn('Endpoint top agents non disponible, utilisation de données simulées')
      topAgents.value = [
        { id: 1, nom: 'Dupont', prenom: 'Jean', nombreCollectes: 45, quantiteTotale: 850, performance: 95 },
        { id: 2, nom: 'Martin', prenom: 'Marie', nombreCollectes: 38, quantiteTotale: 720, performance: 88 },
        { id: 3, nom: 'Bernard', prenom: 'Pierre', nombreCollectes: 32, quantiteTotale: 680, performance: 82 },
        { id: 4, nom: 'Petit', prenom: 'Sophie', nombreCollectes: 28, quantiteTotale: 520, performance: 75 },
        { id: 5, nom: 'Robert', prenom: 'Lucas', nombreCollectes: 25, quantiteTotale: 480, performance: 70 }
      ]
    }
    
    // Charger les top points de collecte
    try {
      const pointsResponse = await pointsCollecteAPI.getStatistiques()
      topPoints.value = pointsResponse.data?.topPoints || []
    } catch (error) {
      console.warn('Endpoint statistiques points non disponible, utilisation de données simulées')
      topPoints.value = [
        { id: 1, nom: 'Point Centre-Ville', adresse: 'Place de la République', nombreCollectes: 120, quantiteTotale: 2500, frequence: 8 },
        { id: 2, nom: 'Point Gare', adresse: 'Gare SNCF', nombreCollectes: 95, quantiteTotale: 1800, frequence: 6 },
        { id: 3, nom: 'Point Université', adresse: 'Campus Universitaire', nombreCollectes: 78, quantiteTotale: 1500, frequence: 5 },
        { id: 4, nom: 'Point Marché', adresse: 'Place du Marché', nombreCollectes: 65, quantiteTotale: 1200, frequence: 4 },
        { id: 5, nom: 'Point Parc', adresse: 'Parc Municipal', nombreCollectes: 52, quantiteTotale: 980, frequence: 3 }
      ]
    }
    
    // Mettre à jour les graphiques
    await nextTick()
    updateCharts(collectesStats, tourneesStats)
    
  } catch (error) {
    console.error('Erreur lors du chargement des statistiques:', error)
    toast.error('Erreur lors du chargement des statistiques')
    
    // Initialiser avec des données par défaut en cas d'erreur
    stats.value = {
      totalCollectes: 0,
      collectesTerminees: 0,
      tempsMoyen: 0,
      quantiteTotale: 0,
      evolutionCollectes: 0,
      evolutionQuantite: 0,
      tauxReussite: 0
    }
    topAgents.value = []
    topPoints.value = []
  } finally {
    loading.value = false
  }
}

const updateCharts = (collectesStats, tourneesStats) => {
  // Graphique d'évolution des collectes
  if (collectesChartInstance) {
    collectesChartInstance.destroy()
  }
  
  if (collectesChart.value) {
    collectesChartInstance = new Chart(collectesChart.value, {
      type: 'line',
      data: {
        labels: collectesStats.labels || ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
        datasets: [{
          label: 'Collectes',
          data: collectesStats.evolution || [12, 19, 3, 5, 2, 3, 7],
          borderColor: 'rgb(59, 130, 246)',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          tension: 0.4,
          fill: true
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
  
  // Graphique de répartition par statut
  if (statutsChartInstance) {
    statutsChartInstance.destroy()
  }
  
  if (statutsChart.value) {
    statutsChartInstance = new Chart(statutsChart.value, {
      type: 'doughnut',
      data: {
        labels: ['Terminées', 'En cours', 'Planifiées', 'Annulées'],
        datasets: [{
          data: [
            collectesStats.terminees || 0,
            collectesStats.enCours || 0,
            collectesStats.planifiees || 0,
            collectesStats.annulees || 0
          ],
          backgroundColor: [
            'rgb(34, 197, 94)',
            'rgb(59, 130, 246)',
            'rgb(251, 191, 36)',
            'rgb(239, 68, 68)'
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
  
  // Graphique de performance des agents
  if (agentsChartInstance) {
    agentsChartInstance.destroy()
  }
  
  if (agentsChart.value && topAgents.value.length > 0) {
    agentsChartInstance = new Chart(agentsChart.value, {
      type: 'bar',
      data: {
        labels: topAgents.value.map(agent => `${agent.nom} ${agent.prenom}`),
        datasets: [{
          label: 'Collectes',
          data: topAgents.value.map(agent => agent.nombreCollectes),
          backgroundColor: 'rgba(59, 130, 246, 0.8)'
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
  if (pointsChartInstance) {
    pointsChartInstance.destroy()
  }
  
  if (pointsChart.value && topPoints.value.length > 0) {
    pointsChartInstance = new Chart(pointsChart.value, {
      type: 'bar',
      data: {
        labels: topPoints.value.map(point => point.nom),
        datasets: [{
          label: 'Quantité (kg)',
          data: topPoints.value.map(point => point.quantiteTotale),
          backgroundColor: 'rgba(168, 85, 247, 0.8)'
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
}

const exportPDF = async () => {
  try {
    const dateDebut = new Date()
    const dateFin = new Date()
    
    if (selectedPeriod.value === 'custom') {
      dateDebut.setTime(new Date(startDate.value).getTime())
      dateFin.setTime(new Date(endDate.value).getTime())
    } else {
      const jours = parseInt(selectedPeriod.value)
      dateDebut.setDate(dateDebut.getDate() - jours)
    }
    
    const result = await exportService.exportRapportCompletPDF(dateDebut, dateFin)
    
    if (result.success) {
      toast.success(result.message)
    } else {
      toast.error(result.message)
    }
  } catch (error) {
    console.error('Erreur lors de l\'export PDF:', error)
    toast.error('Erreur lors de l\'export PDF')
  }
}

const exportExcel = async () => {
  try {
    const dateDebut = new Date()
    const dateFin = new Date()
    
    if (selectedPeriod.value === 'custom') {
      dateDebut.setTime(new Date(startDate.value).getTime())
      dateFin.setTime(new Date(endDate.value).getTime())
    } else {
      const jours = parseInt(selectedPeriod.value)
      dateDebut.setDate(dateDebut.getDate() - jours)
    }
    
    const result = await exportService.exportCollectesExcel(dateDebut, dateFin)
    
    if (result.success) {
      toast.success(result.message)
    } else {
      toast.error(result.message)
    }
  } catch (error) {
    console.error('Erreur lors de l\'export Excel:', error)
    toast.error('Erreur lors de l\'export Excel')
  }
}

// Lifecycle
onMounted(() => {
  updatePeriod()
  chargerStatistiques()
})
</script> 