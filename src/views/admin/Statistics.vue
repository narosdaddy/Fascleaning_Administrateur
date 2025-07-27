<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Statistiques</h1>
        <p class="text-gray-600">Analyses détaillées de votre système</p>
      </div>
      <div class="flex items-center space-x-4">
        <select v-model="selectedPeriod" class="input-field">
          <option value="7">7 derniers jours</option>
          <option value="30">30 derniers jours</option>
          <option value="90">3 derniers mois</option>
          <option value="365">1 an</option>
        </select>
        <button @click="refreshStats" class="btn-secondary">
          Actualiser
        </button>
      </div>
    </div>

    <!-- Graphiques -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="card">
        <h3 class="text-lg font-medium text-gray-900 mb-4">Évolution des collectes</h3>
        <div class="h-64">
          <canvas ref="collectionsChart"></canvas>
        </div>
      </div>

      <div class="card">
        <h3 class="text-lg font-medium text-gray-900 mb-4">Répartition par type</h3>
        <div class="h-64">
          <canvas ref="typesChart"></canvas>
        </div>
      </div>

      <div class="card">
        <h3 class="text-lg font-medium text-gray-900 mb-4">Performance des agents</h3>
        <div class="h-64">
          <canvas ref="agentsChart"></canvas>
        </div>
      </div>

      <div class="card">
        <h3 class="text-lg font-medium text-gray-900 mb-4">Taux de remplissage</h3>
        <div class="h-64">
          <canvas ref="fillingChart"></canvas>
        </div>
      </div>
    </div>

    <!-- Métriques détaillées -->
    <div class="card">
      <h3 class="text-lg font-medium text-gray-900 mb-4">Métriques détaillées</h3>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="text-center">
          <div class="text-3xl font-bold text-primary-600">{{ metrics.totalCollectes }}</div>
          <div class="text-sm text-gray-500">Total collectes</div>
        </div>
        <div class="text-center">
          <div class="text-3xl font-bold text-green-600">{{ metrics.tonnageTotal }}t</div>
          <div class="text-sm text-gray-500">Tonnage total</div>
        </div>
        <div class="text-center">
          <div class="text-3xl font-bold text-blue-600">{{ metrics.efficacite }}%</div>
          <div class="text-sm text-gray-500">Efficacité</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { Chart, registerables } from 'chart.js'
import { useToast } from 'vue-toastification'

Chart.register(...registerables)

const toast = useToast()

// Références pour les graphiques
const collectionsChart = ref(null)
const typesChart = ref(null)
const agentsChart = ref(null)
const fillingChart = ref(null)

// État
const selectedPeriod = ref(30)
const metrics = ref({
  totalCollectes: 0,
  tonnageTotal: 0,
  efficacite: 0
})

// Méthodes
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
        maintainAspectRatio: false
      }
    })
  }

  // Graphique des types
  const typesCtx = typesChart.value?.getContext('2d')
  if (typesCtx) {
    new Chart(typesCtx, {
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
        maintainAspectRatio: false
      }
    })
  }

  // Graphique des agents
  const agentsCtx = agentsChart.value?.getContext('2d')
  if (agentsCtx) {
    new Chart(agentsCtx, {
      type: 'bar',
      data: {
        labels: ['Agent 1', 'Agent 2', 'Agent 3'],
        datasets: [{
          label: 'Collectes effectuées',
          data: [45, 38, 52],
          backgroundColor: 'rgba(59, 130, 246, 0.8)'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    })
  }

  // Graphique de remplissage
  const fillingCtx = fillingChart.value?.getContext('2d')
  if (fillingCtx) {
    new Chart(fillingCtx, {
      type: 'line',
      data: {
        labels: ['Point 1', 'Point 2', 'Point 3', 'Point 4', 'Point 5'],
        datasets: [{
          label: 'Taux de remplissage (%)',
          data: [75, 45, 90, 20, 60],
          borderColor: 'rgb(34, 197, 94)',
          backgroundColor: 'rgba(34, 197, 94, 0.1)',
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    })
  }
}

const refreshStats = () => {
  // Simuler le chargement des statistiques
  metrics.value = {
    totalCollectes: Math.floor(Math.random() * 1000) + 500,
    tonnageTotal: Math.floor(Math.random() * 500) + 200,
    efficacite: Math.floor(Math.random() * 30) + 70
  }
  toast.success('Statistiques actualisées')
}

// Watchers
watch(selectedPeriod, () => {
  refreshStats()
})

// Lifecycle
onMounted(() => {
  createCharts()
  refreshStats()
})
</script> 