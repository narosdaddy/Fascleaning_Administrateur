<template>
  <div class="space-y-6">
    <!-- En-tête -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Points de collecte</h1>
        <p class="text-gray-600">Gérez les points de collecte de votre réseau</p>
      </div>
      <button
        @click="showCreateModal = true"
        class="btn-primary"
      >
        <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
        </svg>
        Nouveau point
      </button>
    </div>

    <!-- Filtres et recherche -->
    <div class="card">
      <div class="flex flex-col sm:flex-row gap-4">
        <div class="flex-1">
          <label class="block text-sm font-medium text-gray-700 mb-1">Recherche</label>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Rechercher par nom, adresse, type..."
            class="input-field"
            @input="handleSearch"
          />
        </div>
        <div class="sm:w-48">
          <label class="block text-sm font-medium text-gray-700 mb-1">Type de déchet</label>
          <select v-model="typeFilter" class="input-field" @change="handleFilter">
            <option value="">Tous les types</option>
            <option value="ORDURES_MENAGERES">Ordures ménagères</option>
            <option value="RECYCLAGE">Recyclage</option>
            <option value="VERRE">Verre</option>
            <option value="ORGANIQUE">Organique</option>
            <option value="DANGEREUX">Dangereux</option>
          </select>
        </div>
        <div class="sm:w-48">
          <label class="block text-sm font-medium text-gray-700 mb-1">Statut</label>
          <select v-model="statusFilter" class="input-field" @change="handleFilter">
            <option value="">Tous les statuts</option>
            <option value="true">Actif</option>
            <option value="false">Inactif</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Vue carte/tableau -->
    <div class="card">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-lg font-medium text-gray-900">Points de collecte</h3>
        <div class="flex items-center space-x-2">
          <button
            @click="viewMode = 'table'"
            :class="viewMode === 'table' ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-700'"
            class="px-3 py-1 rounded-md text-sm font-medium"
          >
            Tableau
          </button>
          <button
            @click="viewMode = 'map'"
            :class="viewMode === 'map' ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-700'"
            class="px-3 py-1 rounded-md text-sm font-medium"
          >
            Carte
          </button>
        </div>
      </div>

      <!-- Vue tableau -->
      <div v-if="viewMode === 'table'" class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="table-header">Point de collecte</th>
              <th class="table-header">Adresse</th>
              <th class="table-header">Type</th>
              <th class="table-header">Niveau</th>
              <th class="table-header">Statut</th>
              <th class="table-header">Dernière collecte</th>
              <th class="table-header">Actions</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="point in filteredPoints" :key="point.id" class="hover:bg-gray-50">
              <td class="table-cell">
                <div class="flex items-center">
                  <div class="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                  </div>
                  <div class="ml-3">
                    <div class="text-sm font-medium text-gray-900">{{ point.nom }}</div>
                    <div class="text-sm text-gray-500">ID: {{ point.id }}</div>
                  </div>
                </div>
              </td>
              <td class="table-cell">
                <div class="text-sm text-gray-900">{{ point.adresse }}</div>
                <div class="text-sm text-gray-500">
                  {{ point.latitude }}, {{ point.longitude }}
                </div>
              </td>
              <td class="table-cell">
                <span :class="getTypeBadgeClass(point.typeDechet)">
                  {{ getTypeLabel(point.typeDechet) }}
                </span>
              </td>
              <td class="table-cell">
                <div class="flex items-center">
                  <div class="w-16 bg-gray-200 rounded-full h-2 mr-2">
                    <div
                      :class="getNiveauClass(point.niveauRemplissage)"
                      class="h-2 rounded-full"
                      :style="{ width: `${point.niveauRemplissage}%` }"
                    ></div>
                  </div>
                  <span class="text-sm text-gray-900">{{ point.niveauRemplissage }}%</span>
                </div>
              </td>
              <td class="table-cell">
                <span :class="point.actif ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'" class="inline-flex px-2 py-1 text-xs font-semibold rounded-full">
                  {{ point.actif ? 'Actif' : 'Inactif' }}
                </span>
              </td>
              <td class="table-cell">
                <div class="text-sm text-gray-900">
                  {{ formatDate(point.derniereCollecte) }}
                </div>
              </td>
              <td class="table-cell">
                <div class="flex items-center space-x-2">
                  <button
                    @click="editPoint(point)"
                    class="text-primary-600 hover:text-primary-900"
                    title="Modifier"
                  >
                    <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                    </svg>
                  </button>
                  <button
                    @click="updateNiveau(point.id)"
                    class="text-yellow-600 hover:text-yellow-900"
                    title="Mettre à jour niveau"
                  >
                    <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                    </svg>
                  </button>
                  <button
                    @click="deletePoint(point.id)"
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

      <!-- Vue carte -->
      <div v-else class="h-96 bg-gray-100 rounded-lg flex items-center justify-center">
        <div class="text-center">
          <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-1.447-.894L15 4m0 13V4m-6 3l6-3"></path>
          </svg>
          <h3 class="mt-2 text-sm font-medium text-gray-900">Carte interactive</h3>
          <p class="mt-1 text-sm text-gray-500">
            Intégration de carte interactive à venir
          </p>
        </div>
      </div>
    </div>

    <!-- Modal de création/édition -->
    <PointCollecteModal
      v-if="showCreateModal || showEditModal"
      :point="editingPoint"
      :is-edit="showEditModal"
      @close="closeModal"
      @saved="handlePointSaved"
    />

    <!-- Modal de mise à jour du niveau -->
    <NiveauModal
      v-if="showNiveauModal"
      :point-id="selectedPointId"
      @close="showNiveauModal = false"
      @updated="handleNiveauUpdated"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import { useToast } from 'vue-toastification'
import { pointsCollecteAPI } from '@/services/api'
import PointCollecteModal from '@/components/PointCollecteModal.vue'
import NiveauModal from '@/components/NiveauModal.vue'

const toast = useToast()

// État
const points = ref([])
const isLoading = ref(false)
const searchQuery = ref('')
const typeFilter = ref('')
const statusFilter = ref('')
const viewMode = ref('table')
const showCreateModal = ref(false)
const showEditModal = ref(false)
const showNiveauModal = ref(false)
const editingPoint = ref(null)
const selectedPointId = ref(null)

// Computed
const filteredPoints = computed(() => {
  let filtered = points.value

  // Filtre par recherche
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(point =>
      point.nom.toLowerCase().includes(query) ||
      point.adresse.toLowerCase().includes(query) ||
      point.typeDechet.toLowerCase().includes(query)
    )
  }

  // Filtre par type
  if (typeFilter.value) {
    filtered = filtered.filter(point => point.typeDechet === typeFilter.value)
  }

  // Filtre par statut
  if (statusFilter.value !== '') {
    const isActive = statusFilter.value === 'true'
    filtered = filtered.filter(point => point.actif === isActive)
  }

  return filtered
})

// Méthodes
const loadPoints = async () => {
  try {
    isLoading.value = true
    const response = await pointsCollecteAPI.getAll()
    points.value = response.data
  } catch (error) {
    toast.error('Erreur lors du chargement des points de collecte')
  } finally {
    isLoading.value = false
  }
}

const handleSearch = () => {
  // Recherche en temps réel
}

const handleFilter = () => {
  // Filtrage en temps réel
}

const getTypeLabel = (type) => {
  const labels = {
    'ORDURES_MENAGERES': 'Ordures ménagères',
    'RECYCLAGE': 'Recyclage',
    'VERRE': 'Verre',
    'ORGANIQUE': 'Organique',
    'DANGEREUX': 'Dangereux'
  }
  return labels[type] || type
}

const getTypeBadgeClass = (type) => {
  const classes = {
    'ORDURES_MENAGERES': 'bg-gray-100 text-gray-800',
    'RECYCLAGE': 'bg-green-100 text-green-800',
    'VERRE': 'bg-blue-100 text-blue-800',
    'ORGANIQUE': 'bg-yellow-100 text-yellow-800',
    'DANGEREUX': 'bg-red-100 text-red-800'
  }
  return `inline-flex px-2 py-1 text-xs font-semibold rounded-full ${classes[type] || 'bg-gray-100 text-gray-800'}`
}

const getNiveauClass = (niveau) => {
  if (niveau >= 80) return 'bg-red-500'
  if (niveau >= 60) return 'bg-yellow-500'
  return 'bg-green-500'
}

const formatDate = (dateString) => {
  if (!dateString) return 'Jamais'
  return format(new Date(dateString), 'dd/MM/yyyy HH:mm', { locale: fr })
}

const editPoint = (point) => {
  editingPoint.value = { ...point }
  showEditModal.value = true
}

const updateNiveau = (pointId) => {
  selectedPointId.value = pointId
  showNiveauModal.value = true
}

const deletePoint = async (pointId) => {
  if (!confirm('Êtes-vous sûr de vouloir supprimer ce point de collecte ?')) {
    return
  }

  try {
    await pointsCollecteAPI.delete(pointId)
    await loadPoints()
    toast.success('Point de collecte supprimé avec succès')
  } catch (error) {
    toast.error('Erreur lors de la suppression du point de collecte')
  }
}

const closeModal = () => {
  showCreateModal.value = false
  showEditModal.value = false
  editingPoint.value = null
}

const handlePointSaved = async () => {
  await loadPoints()
  closeModal()
  toast.success('Point de collecte sauvegardé avec succès')
}

const handleNiveauUpdated = async () => {
  await loadPoints()
  showNiveauModal.value = false
  toast.success('Niveau de remplissage mis à jour')
}

// Lifecycle
onMounted(() => {
  loadPoints()
})
</script> 