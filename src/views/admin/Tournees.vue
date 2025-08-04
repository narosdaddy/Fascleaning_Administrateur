<template>
  <div class="space-y-6">
    <!-- En-tête -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Gestion des tournées</h1>
        <p class="text-gray-600">Planifiez et gérez les tournées de collecte</p>
      </div>
      <button
        @click="showCreateModal = true"
        class="btn-primary"
      >
        <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
        </svg>
        Nouvelle tournée
      </button>
    </div>

    <!-- Statistiques des tournées -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div class="stat-card">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <div class="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3a4 4 0 118 0v4m-4 6v6m-4-6h8m-8 6h8"></path>
              </svg>
            </div>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-500">Total tournées</p>
            <p class="text-2xl font-semibold text-gray-900">{{ stats.total }}</p>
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
            <p class="text-sm font-medium text-gray-500">Terminées</p>
            <p class="text-2xl font-semibold text-gray-900">{{ stats.terminees }}</p>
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
            <p class="text-sm font-medium text-gray-500">En cours</p>
            <p class="text-2xl font-semibold text-gray-900">{{ stats.enCours }}</p>
          </div>
        </div>
      </div>

      <div class="stat-card">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <div class="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3a4 4 0 118 0v4m-4 6v6m-4-6h8m-8 6h8"></path>
              </svg>
            </div>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-500">Planifiées</p>
            <p class="text-2xl font-semibold text-gray-900">{{ stats.planifiees }}</p>
          </div>
        </div>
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
            placeholder="Rechercher par nom, agent..."
            class="input-field"
          />
        </div>
        <div class="sm:w-48">
          <label class="block text-sm font-medium text-gray-700 mb-1">Statut</label>
          <select v-model="statusFilter" class="input-field">
            <option value="">Tous les statuts</option>
            <option value="PLANIFIEE">Planifiée</option>
            <option value="EN_COURS">En cours</option>
            <option value="TERMINEE">Terminée</option>
            <option value="ANNULEE">Annulée</option>
          </select>
        </div>
        <div class="sm:w-48">
          <label class="block text-sm font-medium text-gray-700 mb-1">Agent</label>
          <select v-model="agentFilter" class="input-field">
            <option value="">Tous les agents</option>
            <option v-for="agent in agents" :key="agent.id" :value="agent.id">
              {{ agent.nom }} {{ agent.prenom }}
            </option>
          </select>
        </div>
      </div>
    </div>

    <!-- Tableau des tournées -->
    <div class="card">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="table-header">Tournée</th>
              <th class="table-header">Agent</th>
              <th class="table-header">Date planification</th>
              <th class="table-header">Statut</th>
              <th class="table-header">Points de collecte</th>
              <th class="table-header">Actions</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="tournee in filteredTournees" :key="tournee.id" class="hover:bg-gray-50">
              <td class="table-cell">
                <div class="flex items-center">
                  <div class="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <svg class="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3a4 4 0 118 0v4m-4 6v6m-4-6h8m-8 6h8"></path>
                    </svg>
                  </div>
                  <div class="ml-3">
                    <div class="text-sm font-medium text-gray-900">{{ tournee.nom }}</div>
                    <div class="text-sm text-gray-500">{{ tournee.description }}</div>
                  </div>
                </div>
              </td>
              <td class="table-cell">
                <div class="text-sm text-gray-900">
                  {{ getAgentName(tournee.agentId) }}
                </div>
              </td>
              <td class="table-cell">
                <div class="text-sm text-gray-900">
                  {{ formatDate(tournee.datePlanification) }}
                </div>
              </td>
              <td class="table-cell">
                <span :class="getStatusBadgeClass(tournee.statut)">
                  {{ getStatusLabel(tournee.statut) }}
                </span>
              </td>
              <td class="table-cell">
                <div class="text-sm text-gray-900">
                  {{ tournee.pointsCollecte?.length || 0 }} points
                </div>
              </td>
              <td class="table-cell">
                <div class="flex items-center space-x-2">
                  <!-- Démarrer -->
                  <button
                    v-if="tournee.statut === 'PLANIFIEE'"
                    @click="demarrerTournee(tournee.id)"
                    class="text-blue-600 hover:text-blue-900"
                    title="Démarrer"
                  >
                    <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </button>
                  
                  <!-- Terminer -->
                  <button
                    v-if="tournee.statut === 'EN_COURS'"
                    @click="terminerTournee(tournee.id)"
                    class="text-green-600 hover:text-green-900"
                    title="Terminer"
                  >
                    <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </button>
                  
                  <!-- Annuler -->
                  <button
                    v-if="['PLANIFIEE', 'EN_COURS'].includes(tournee.statut)"
                    @click="annulerTournee(tournee.id)"
                    class="text-red-600 hover:text-red-900"
                    title="Annuler"
                  >
                    <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                  </button>
                  
                  <!-- Modifier -->
                  <button
                    @click="editTournee(tournee)"
                    class="text-indigo-600 hover:text-indigo-900"
                    title="Modifier"
                  >
                    <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                    </svg>
                  </button>
                  
                  <!-- Supprimer -->
                  <button
                    @click="deleteTournee(tournee.id)"
                    class="text-red-600 hover:text-red-900"
                    title="Supprimer"
                  >
                    <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal de création/édition -->
    <TourneeModal
      v-if="showCreateModal || showEditModal"
      :tournee="editingTournee"
      :is-edit="showEditModal"
      @close="closeModal"
      @saved="handleTourneeSaved"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import { useToast } from 'vue-toastification'
import { tourneesAPI, usersAPI } from '@/services/api'
import TourneeModal from '@/components/TourneeModal.vue'

const toast = useToast()

// État
const tournees = ref([])
const agents = ref([])
const isLoading = ref(false)
const searchQuery = ref('')
const statusFilter = ref('')
const agentFilter = ref('')
const showCreateModal = ref(false)
const showEditModal = ref(false)
const editingTournee = ref(null)

// Statistiques
const stats = ref({
  total: 0,
  terminees: 0,
  enCours: 0,
  planifiees: 0
})

// Computed
const filteredTournees = computed(() => {
  let filtered = tournees.value

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(tournee =>
      tournee.nom.toLowerCase().includes(query) ||
      tournee.description.toLowerCase().includes(query)
    )
  }

  if (statusFilter.value) {
    filtered = filtered.filter(tournee => tournee.statut === statusFilter.value)
  }

  if (agentFilter.value) {
    filtered = filtered.filter(tournee => tournee.agentId === agentFilter.value)
  }

  return filtered
})

// Méthodes
const loadTournees = async () => {
  try {
    isLoading.value = true
    const response = await tourneesAPI.getAll()
    tournees.value = response.data
    calculateStats()
  } catch (error) {
    console.error('Erreur lors du chargement des tournées:', error)
    toast.error('Erreur lors du chargement des tournées')
  } finally {
    isLoading.value = false
  }
}

const loadStats = async () => {
  try {
    const response = await tourneesAPI.getStatistiques()
    stats.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des statistiques:', error)
    calculateStats()
  }
}

const demarrerTournee = async (id) => {
  try {
    await tourneesAPI.demarrer(id)
    toast.success('Tournée démarrée avec succès')
    await loadTournees()
    await loadStats()
  } catch (error) {
    console.error('Erreur lors du démarrage de la tournée:', error)
    toast.error('Erreur lors du démarrage de la tournée')
  }
}

const terminerTournee = async (id) => {
  try {
    await tourneesAPI.terminer(id)
    toast.success('Tournée terminée avec succès')
    await loadTournees()
    await loadStats()
  } catch (error) {
    console.error('Erreur lors de la finalisation de la tournée:', error)
    toast.error('Erreur lors de la finalisation de la tournée')
  }
}

const annulerTournee = async (id) => {
  const raison = prompt('Raison de l\'annulation:')
  if (!raison) return
  
  try {
    await tourneesAPI.annuler(id, { raison })
    toast.success('Tournée annulée avec succès')
    await loadTournees()
    await loadStats()
  } catch (error) {
    console.error('Erreur lors de l\'annulation de la tournée:', error)
    toast.error('Erreur lors de l\'annulation de la tournée')
  }
}

const assignerAgent = async (tourneeId, agentId) => {
  try {
    await tourneesAPI.assignerAgent(tourneeId, { agentId })
    toast.success('Agent assigné avec succès')
    await loadTournees()
  } catch (error) {
    console.error('Erreur lors de l\'assignation de l\'agent:', error)
    toast.error('Erreur lors de l\'assignation de l\'agent')
  }
}

const loadAgents = async () => {
  try {
    const response = await usersAPI.getAgents()
    agents.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des agents')
  }
}

const calculateStats = () => {
  stats.value = {
    total: tournees.value.length,
    terminees: tournees.value.filter(t => t.statut === 'TERMINEE').length,
    enCours: tournees.value.filter(t => t.statut === 'EN_COURS').length,
    planifiees: tournees.value.filter(t => t.statut === 'PLANIFIEE').length
  }
}

const getAgentName = (agentId) => {
  const agent = agents.value.find(a => a.id === agentId)
  return agent ? `${agent.nom} ${agent.prenom}` : 'Non assigné'
}

const getStatusLabel = (status) => {
  const labels = {
    'PLANIFIEE': 'Planifiée',
    'EN_COURS': 'En cours',
    'TERMINEE': 'Terminée',
    'ANNULEE': 'Annulée'
  }
  return labels[status] || status
}

const getStatusBadgeClass = (status) => {
  const classes = {
    'PLANIFIEE': 'bg-blue-100 text-blue-800',
    'EN_COURS': 'bg-yellow-100 text-yellow-800',
    'TERMINEE': 'bg-green-100 text-green-800',
    'ANNULEE': 'bg-red-100 text-red-800'
  }
  return `inline-flex px-2 py-1 text-xs font-semibold rounded-full ${classes[status] || 'bg-gray-100 text-gray-800'}`
}

const formatDate = (dateString) => {
  if (!dateString) return '-'
  return format(new Date(dateString), 'dd/MM/yyyy HH:mm', { locale: fr })
}

const editTournee = (tournee) => {
  editingTournee.value = { ...tournee }
  showEditModal.value = true
}

const deleteTournee = async (tourneeId) => {
  if (!confirm('Êtes-vous sûr de vouloir supprimer cette tournée ?')) {
    return
  }

  try {
    await tourneesAPI.delete(tourneeId)
    await loadTournees()
    toast.success('Tournée supprimée avec succès')
  } catch (error) {
    toast.error('Erreur lors de la suppression de la tournée')
  }
}

const closeModal = () => {
  showCreateModal.value = false
  showEditModal.value = false
  editingTournee.value = null
}

const handleTourneeSaved = async () => {
  await loadTournees()
  closeModal()
  toast.success('Tournée sauvegardée avec succès')
}

// Lifecycle
onMounted(async () => {
  await Promise.all([loadTournees(), loadAgents(), loadStats()])
})
</script> 