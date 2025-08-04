<template>
  <div class="space-y-6">
    <!-- En-tête -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Gestion des réclamations</h1>
        <p class="text-gray-600">Traitez et gérez les réclamations des utilisateurs</p>
      </div>
      <button
        @click="showCreateModal = true"
        class="btn-primary"
      >
        <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
        </svg>
        Nouvelle réclamation
      </button>
    </div>

    <!-- Statistiques des réclamations -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div class="stat-card">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <div class="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
            </div>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-500">Total réclamations</p>
            <p class="text-2xl font-semibold text-gray-900">{{ stats.total }}</p>
          </div>
        </div>
      </div>

      <div class="stat-card">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <div class="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
              </svg>
            </div>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-500">Urgentes</p>
            <p class="text-2xl font-semibold text-gray-900">{{ stats.urgentes }}</p>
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
            <p class="text-sm font-medium text-gray-500">En attente</p>
            <p class="text-2xl font-semibold text-gray-900">{{ stats.enAttente }}</p>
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
            <p class="text-sm font-medium text-gray-500">Résolues</p>
            <p class="text-2xl font-semibold text-gray-900">{{ stats.resolues }}</p>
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
            placeholder="Rechercher par titre, description..."
            class="input-field"
          />
        </div>
        <div class="sm:w-48">
          <label class="block text-sm font-medium text-gray-700 mb-1">Type</label>
          <select v-model="typeFilter" class="input-field">
            <option value="">Tous les types</option>
            <option value="PROBLEME_COLLECTE">Problème de collecte</option>
            <option value="POINT_PLEIN">Point de collecte plein</option>
            <option value="HORAIRE">Problème d'horaire</option>
            <option value="AUTRE">Autre</option>
          </select>
        </div>
        <div class="sm:w-48">
          <label class="block text-sm font-medium text-gray-700 mb-1">Statut</label>
          <select v-model="statusFilter" class="input-field">
            <option value="">Tous les statuts</option>
            <option value="OUVERTE">Ouverte</option>
            <option value="EN_COURS">En cours</option>
            <option value="RESOLUE">Résolue</option>
            <option value="FERMEE">Fermée</option>
          </select>
        </div>
        <div class="sm:w-48">
          <label class="block text-sm font-medium text-gray-700 mb-1">Priorité</label>
          <select v-model="priorityFilter" class="input-field">
            <option value="">Toutes les priorités</option>
            <option value="FAIBLE">Faible</option>
            <option value="MOYENNE">Moyenne</option>
            <option value="HAUTE">Haute</option>
            <option value="URGENTE">Urgente</option>
          </select>
        </div>
      </div>
      <div class="flex justify-end gap-2 mt-4">
        <button @click="appliquerFiltres" class="btn-primary">
          Filtrer
        </button>
        <button @click="reinitialiserFiltres" class="btn-secondary">
          Réinitialiser
        </button>
      </div>
    </div>

    <!-- Tableau des réclamations -->
    <div class="card">
      <div v-if="loading" class="flex justify-center py-8">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
      
      <div v-else>
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="table-header">Titre</th>
                <th class="table-header">Utilisateur</th>
                <th class="table-header">Point de collecte</th>
                <th class="table-header">Type</th>
                <th class="table-header">Priorité</th>
                <th class="table-header">Statut</th>
                <th class="table-header">Date création</th>
                <th class="table-header">Actions</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="reclamation in reclamationsFiltrees" :key="reclamation.id" class="hover:bg-gray-50">
                <td class="table-cell">
                  <div class="text-sm font-medium text-gray-900">
                    {{ reclamation.titre }}
                  </div>
                  <div class="text-sm text-gray-500">
                    {{ reclamation.description.substring(0, 50) }}...
                  </div>
                </td>
                <td class="table-cell">
                  <div class="text-sm text-gray-900">
                    {{ reclamation.utilisateur?.nom }} {{ reclamation.utilisateur?.prenom }}
                  </div>
                  <div class="text-sm text-gray-500">
                    {{ reclamation.utilisateur?.email }}
                  </div>
                </td>
                <td class="table-cell">
                  <div class="text-sm text-gray-900">
                    {{ reclamation.pointCollecte?.nom || 'N/A' }}
                  </div>
                </td>
                <td class="table-cell">
                  <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                    {{ getTypeLabel(reclamation.type) }}
                  </span>
                </td>
                <td class="table-cell">
                  <span :class="getPriorityBadgeClass(reclamation.priorite)">
                    {{ getPriorityLabel(reclamation.priorite) }}
                  </span>
                </td>
                <td class="table-cell">
                  <span :class="getStatusBadgeClass(reclamation.statut)">
                    {{ getStatusLabel(reclamation.statut) }}
                  </span>
                </td>
                <td class="table-cell">
                  <div class="text-sm text-gray-900">
                    {{ formatDate(reclamation.dateCreation) }}
                  </div>
                </td>
                <td class="table-cell">
                  <div class="flex items-center space-x-2">
                    <!-- Voir détails -->
                    <button
                      @click="voirDetails(reclamation)"
                      class="text-blue-600 hover:text-blue-900"
                      title="Voir détails"
                    >
                      <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                      </svg>
                    </button>
                    
                    <!-- Répondre -->
                    <button
                      v-if="reclamation.statut !== 'FERMEE'"
                      @click="repondre(reclamation)"
                      class="text-green-600 hover:text-green-900"
                      title="Répondre"
                    >
                      <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"></path>
                      </svg>
                    </button>
                    
                    <!-- Résoudre -->
                    <button
                      v-if="reclamation.statut === 'EN_COURS'"
                      @click="resoudre(reclamation.id)"
                      class="text-green-600 hover:text-green-900"
                      title="Résoudre"
                    >
                      <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                    </button>
                    
                    <!-- Fermer -->
                    <button
                      v-if="reclamation.statut !== 'FERMEE'"
                      @click="fermer(reclamation.id)"
                      class="text-red-600 hover:text-red-900"
                      title="Fermer"
                    >
                      <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- État vide -->
        <div v-if="reclamationsFiltrees.length === 0" class="text-center py-12">
          <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
          </svg>
          <h3 class="mt-2 text-sm font-medium text-gray-900">Aucune réclamation</h3>
          <p class="mt-1 text-sm text-gray-500">
            {{ searchQuery || typeFilter || statusFilter || priorityFilter ? 'Aucune réclamation ne correspond à vos critères.' : 'Aucune réclamation pour le moment.' }}
          </p>
        </div>
      </div>
    </div>

    <!-- Modal de création -->
    <ReclamationModal
      v-if="showCreateModal"
      @close="showCreateModal = false"
      @saved="reclamationSauvegardee"
    />

    <!-- Modal de détails -->
    <div v-if="showDetailsModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" @click="showDetailsModal = false">
      <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white" @click.stop>
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-lg font-medium text-gray-900">Détails de la réclamation</h3>
          <button @click="showDetailsModal = false" class="text-gray-400 hover:text-gray-600">
            <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
        
        <div v-if="reclamationSelectionnee" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700">Titre</label>
            <p class="mt-1 text-sm text-gray-900">{{ reclamationSelectionnee.titre }}</p>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700">Description</label>
            <p class="mt-1 text-sm text-gray-900">{{ reclamationSelectionnee.description }}</p>
          </div>
          
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700">Utilisateur</label>
              <p class="mt-1 text-sm text-gray-900">
                {{ reclamationSelectionnee.utilisateur?.nom }} {{ reclamationSelectionnee.utilisateur?.prenom }}
              </p>
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700">Point de collecte</label>
              <p class="mt-1 text-sm text-gray-900">{{ reclamationSelectionnee.pointCollecte?.nom || 'N/A' }}</p>
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700">Type</label>
              <p class="mt-1 text-sm text-gray-900">{{ getTypeLabel(reclamationSelectionnee.type) }}</p>
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700">Priorité</label>
              <p class="mt-1 text-sm text-gray-900">{{ getPriorityLabel(reclamationSelectionnee.priorite) }}</p>
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700">Statut</label>
              <p class="mt-1 text-sm text-gray-900">{{ getStatusLabel(reclamationSelectionnee.statut) }}</p>
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700">Date création</label>
              <p class="mt-1 text-sm text-gray-900">{{ formatDate(reclamationSelectionnee.dateCreation) }}</p>
            </div>
          </div>
          
          <div v-if="reclamationSelectionnee.reponses && reclamationSelectionnee.reponses.length > 0">
            <label class="block text-sm font-medium text-gray-700">Réponses</label>
            <div class="mt-2 space-y-2">
              <div v-for="reponse in reclamationSelectionnee.reponses" :key="reponse.id" class="bg-gray-50 p-3 rounded">
                <p class="text-sm text-gray-900">{{ reponse.contenu }}</p>
                <p class="text-xs text-gray-500 mt-1">
                  {{ reponse.utilisateur?.nom }} {{ reponse.utilisateur?.prenom }} - {{ formatDate(reponse.dateCreation) }}
                </p>
              </div>
            </div>
          </div>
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
import { reclamationsAPI } from '@/services/api'
import ReclamationModal from '@/components/ReclamationModal.vue'

const toast = useToast()

// État
const reclamations = ref([])
const stats = ref({
  total: 0,
  urgentes: 0,
  enAttente: 0,
  resolues: 0
})
const loading = ref(false)
const searchQuery = ref('')
const typeFilter = ref('')
const statusFilter = ref('')
const priorityFilter = ref('')
const showCreateModal = ref(false)
const showDetailsModal = ref(false)
const reclamationSelectionnee = ref(null)

// Computed
const reclamationsFiltrees = computed(() => {
  let filtered = reclamations.value

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(reclamation =>
      reclamation.titre.toLowerCase().includes(query) ||
      reclamation.description.toLowerCase().includes(query)
    )
  }

  if (typeFilter.value) {
    filtered = filtered.filter(reclamation => reclamation.type === typeFilter.value)
  }

  if (statusFilter.value) {
    filtered = filtered.filter(reclamation => reclamation.statut === statusFilter.value)
  }

  if (priorityFilter.value) {
    filtered = filtered.filter(reclamation => reclamation.priorite === priorityFilter.value)
  }

  return filtered.sort((a, b) => new Date(b.dateCreation) - new Date(a.dateCreation))
})

// Méthodes
const chargerReclamations = async () => {
  try {
    loading.value = true
    const response = await reclamationsAPI.getAll()
    reclamations.value = response.data
    calculerStats()
  } catch (error) {
    console.error('Erreur lors du chargement des réclamations:', error)
    toast.error('Erreur lors du chargement des réclamations')
  } finally {
    loading.value = false
  }
}

const chargerStats = async () => {
  try {
    const response = await reclamationsAPI.getStatistiques()
    stats.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des statistiques:', error)
    calculerStats()
  }
}

const calculerStats = () => {
  stats.value = {
    total: reclamations.value.length,
    urgentes: reclamations.value.filter(r => r.priorite === 'URGENTE').length,
    enAttente: reclamations.value.filter(r => r.statut === 'OUVERTE').length,
    resolues: reclamations.value.filter(r => r.statut === 'RESOLUE').length
  }
}

const resoudre = async (id) => {
  try {
    await reclamationsAPI.resoudre(id)
    toast.success('Réclamation résolue avec succès')
    await chargerReclamations()
    await chargerStats()
  } catch (error) {
    console.error('Erreur lors de la résolution:', error)
    toast.error('Erreur lors de la résolution')
  }
}

const fermer = async (id) => {
  try {
    await reclamationsAPI.fermer(id)
    toast.success('Réclamation fermée avec succès')
    await chargerReclamations()
    await chargerStats()
  } catch (error) {
    console.error('Erreur lors de la fermeture:', error)
    toast.error('Erreur lors de la fermeture')
  }
}

const repondre = (reclamation) => {
  // TODO: Implémenter la réponse
  toast.info('Fonctionnalité de réponse à implémenter')
}

const voirDetails = (reclamation) => {
  reclamationSelectionnee.value = reclamation
  showDetailsModal.value = true
}

const appliquerFiltres = () => {
  // Les filtres sont appliqués automatiquement via computed
}

const reinitialiserFiltres = () => {
  searchQuery.value = ''
  typeFilter.value = ''
  statusFilter.value = ''
  priorityFilter.value = ''
}

const reclamationSauvegardee = async () => {
  await chargerReclamations()
  await chargerStats()
  showCreateModal.value = false
  toast.success('Réclamation créée avec succès')
}

// Utilitaires
const getTypeLabel = (type) => {
  const labels = {
    'PROBLEME_COLLECTE': 'Problème de collecte',
    'POINT_PLEIN': 'Point de collecte plein',
    'HORAIRE': 'Problème d\'horaire',
    'AUTRE': 'Autre'
  }
  return labels[type] || type
}

const getStatusLabel = (status) => {
  const labels = {
    'OUVERTE': 'Ouverte',
    'EN_COURS': 'En cours',
    'RESOLUE': 'Résolue',
    'FERMEE': 'Fermée'
  }
  return labels[status] || status
}

const getPriorityLabel = (priority) => {
  const labels = {
    'FAIBLE': 'Faible',
    'MOYENNE': 'Moyenne',
    'HAUTE': 'Haute',
    'URGENTE': 'Urgente'
  }
  return labels[priority] || priority
}

const getStatusBadgeClass = (status) => {
  const classes = {
    'OUVERTE': 'bg-yellow-100 text-yellow-800',
    'EN_COURS': 'bg-blue-100 text-blue-800',
    'RESOLUE': 'bg-green-100 text-green-800',
    'FERMEE': 'bg-gray-100 text-gray-800'
  }
  return `inline-flex px-2 py-1 text-xs font-semibold rounded-full ${classes[status] || 'bg-gray-100 text-gray-800'}`
}

const getPriorityBadgeClass = (priority) => {
  const classes = {
    'FAIBLE': 'bg-green-100 text-green-800',
    'MOYENNE': 'bg-yellow-100 text-yellow-800',
    'HAUTE': 'bg-orange-100 text-orange-800',
    'URGENTE': 'bg-red-100 text-red-800'
  }
  return `inline-flex px-2 py-1 text-xs font-semibold rounded-full ${classes[priority] || 'bg-gray-100 text-gray-800'}`
}

const formatDate = (dateString) => {
  if (!dateString) return '-'
  return format(new Date(dateString), 'dd/MM/yyyy HH:mm', { locale: fr })
}

// Lifecycle
onMounted(async () => {
  await Promise.all([chargerReclamations(), chargerStats()])
})
</script> 