<template>
  <div class="space-y-6">
    <!-- En-tête -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Gestion des utilisateurs</h1>
        <p class="text-gray-600">Gérez les comptes utilisateurs et leurs permissions</p>
      </div>
      <div class="flex items-center space-x-3">
        <button @click="importUsers" class="btn-secondary">
          <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"></path>
          </svg>
          Importer
        </button>
        <button @click="exportUsers" class="btn-secondary">
          <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
          </svg>
          Exporter
        </button>
        <button @click="showCreateModal = true" class="btn-primary">
          <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
          </svg>
          Nouvel utilisateur
        </button>
      </div>
    </div>

    <!-- Statistiques des utilisateurs -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div class="stat-card">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <div class="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"></path>
              </svg>
            </div>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-500">Total utilisateurs</p>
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
            <p class="text-sm font-medium text-gray-500">Actifs</p>
            <p class="text-2xl font-semibold text-gray-900">{{ stats.actifs }}</p>
          </div>
        </div>
      </div>

      <div class="stat-card">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <div class="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
              </svg>
            </div>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-500">Agents</p>
            <p class="text-2xl font-semibold text-gray-900">{{ stats.agents }}</p>
          </div>
        </div>
      </div>

      <div class="stat-card">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <div class="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
              </svg>
            </div>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-500">Administrateurs</p>
            <p class="text-2xl font-semibold text-gray-900">{{ stats.admins }}</p>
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
            placeholder="Rechercher par nom, email..."
            class="input-field"
          />
        </div>
        <div class="sm:w-48">
          <label class="block text-sm font-medium text-gray-700 mb-1">Rôle</label>
          <select v-model="roleFilter" class="input-field">
            <option value="">Tous les rôles</option>
            <option value="ADMIN">Administrateur</option>
            <option value="AGENT">Agent</option>
            <option value="CLIENT">Client</option>
          </select>
        </div>
        <div class="sm:w-48">
          <label class="block text-sm font-medium text-gray-700 mb-1">Statut</label>
          <select v-model="statusFilter" class="input-field">
            <option value="">Tous les statuts</option>
            <option value="true">Actif</option>
            <option value="false">Inactif</option>
          </select>
        </div>
        <div class="flex items-end">
          <button @click="appliquerFiltres" class="btn-primary">
            Filtrer
          </button>
        </div>
      </div>
    </div>

    <!-- Tableau des utilisateurs -->
    <div class="card">
      <div v-if="loading" class="flex justify-center py-8">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
      
      <div v-else>
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="table-header">Utilisateur</th>
                <th class="table-header">Email</th>
                <th class="table-header">Rôle</th>
                <th class="table-header">Statut</th>
                <th class="table-header">Dernière connexion</th>
                <th class="table-header">Actions</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="user in usersFiltres" :key="user.id" class="hover:bg-gray-50">
                <td class="table-cell">
                  <div class="flex items-center">
                    <div class="flex-shrink-0 h-10 w-10">
                      <div class="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                        <span class="text-sm font-medium text-gray-700">
                          {{ user.prenom?.charAt(0) }}{{ user.nom?.charAt(0) }}
                        </span>
                      </div>
                    </div>
                    <div class="ml-4">
                      <div class="text-sm font-medium text-gray-900">
                        {{ user.prenom }} {{ user.nom }}
                      </div>
                      <div class="text-sm text-gray-500">
                        {{ user.telephone || 'Aucun téléphone' }}
                      </div>
                    </div>
                  </div>
                </td>
                <td class="table-cell">
                  <div class="text-sm text-gray-900">{{ user.email }}</div>
                </td>
                <td class="table-cell">
                  <span :class="getRoleBadgeClass(user.role)">
                    {{ getRoleLabel(user.role) }}
                  </span>
                </td>
                <td class="table-cell">
                  <span :class="user.actif ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'" class="inline-flex px-2 py-1 text-xs font-semibold rounded-full">
                    {{ user.actif ? 'Actif' : 'Inactif' }}
                  </span>
                </td>
                <td class="table-cell">
                  <div class="text-sm text-gray-900">
                    {{ formatDate(user.derniereConnexion) }}
                  </div>
                </td>
                <td class="table-cell">
                  <div class="flex items-center space-x-2">
                    <!-- Voir détails -->
                    <button
                      @click="voirDetails(user)"
                      class="text-blue-600 hover:text-blue-900"
                      title="Voir détails"
                    >
                      <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                      </svg>
                    </button>
                    
                    <!-- Modifier -->
                    <button
                      @click="editerUtilisateur(user)"
                      class="text-indigo-600 hover:text-indigo-900"
                      title="Modifier"
                    >
                      <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                      </svg>
                    </button>
                    
                    <!-- Activer/Désactiver -->
                    <button
                      @click="toggleStatus(user)"
                      :class="user.actif ? 'text-red-600 hover:text-red-900' : 'text-green-600 hover:text-green-900'"
                      :title="user.actif ? 'Désactiver' : 'Activer'"
                    >
                      <svg v-if="user.actif" class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636m12.728 12.728L18.364 5.636M5.636 18.364l12.728-12.728"></path>
                      </svg>
                      <svg v-else class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                    </button>
                    
                    <!-- Supprimer -->
                    <button
                      @click="supprimerUtilisateur(user.id)"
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

        <!-- État vide -->
        <div v-if="usersFiltres.length === 0" class="text-center py-12">
          <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"></path>
          </svg>
          <h3 class="mt-2 text-sm font-medium text-gray-900">Aucun utilisateur</h3>
          <p class="mt-1 text-sm text-gray-500">
            {{ searchQuery || roleFilter || statusFilter ? 'Aucun utilisateur ne correspond à vos critères.' : 'Aucun utilisateur pour le moment.' }}
          </p>
        </div>
      </div>
    </div>

    <!-- Modal de création/édition -->
    <UserModal
      v-if="showCreateModal || showEditModal"
      :user="userSelectionne"
      :mode="showEditModal ? 'edit' : 'create'"
      @close="fermerModal"
      @saved="utilisateurSauvegardee"
    />

    <!-- Modal de détails -->
    <div v-if="showDetailsModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" @click="showDetailsModal = false">
      <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white" @click.stop>
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-lg font-medium text-gray-900">Détails de l'utilisateur</h3>
          <button @click="showDetailsModal = false" class="text-gray-400 hover:text-gray-600">
            <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
        
        <div v-if="userSelectionne" class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700">Prénom</label>
              <p class="mt-1 text-sm text-gray-900">{{ userSelectionne.prenom }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Nom</label>
              <p class="mt-1 text-sm text-gray-900">{{ userSelectionne.nom }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Email</label>
              <p class="mt-1 text-sm text-gray-900">{{ userSelectionne.email }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Téléphone</label>
              <p class="mt-1 text-sm text-gray-900">{{ userSelectionne.telephone || 'Non renseigné' }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Rôle</label>
              <p class="mt-1 text-sm text-gray-900">{{ getRoleLabel(userSelectionne.role) }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Statut</label>
              <p class="mt-1 text-sm text-gray-900">{{ userSelectionne.actif ? 'Actif' : 'Inactif' }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Date création</label>
              <p class="mt-1 text-sm text-gray-900">{{ formatDate(userSelectionne.dateCreation) }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Dernière connexion</label>
              <p class="mt-1 text-sm text-gray-900">{{ formatDate(userSelectionne.derniereConnexion) }}</p>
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
import { usersAPI } from '@/services/api'
import UserModal from '@/components/UserModal.vue'

const toast = useToast()

// État
const users = ref([])
const stats = ref({
  total: 0,
  actifs: 0,
  agents: 0,
  admins: 0
})
const loading = ref(false)
const searchQuery = ref('')
const roleFilter = ref('')
const statusFilter = ref('')
const showCreateModal = ref(false)
const showEditModal = ref(false)
const showDetailsModal = ref(false)
const userSelectionne = ref(null)

// Computed
const usersFiltres = computed(() => {
  let filtered = users.value

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(user =>
      user.nom.toLowerCase().includes(query) ||
      user.prenom.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query)
    )
  }

  if (roleFilter.value) {
    filtered = filtered.filter(user => user.role === roleFilter.value)
  }

  if (statusFilter.value !== '') {
    filtered = filtered.filter(user => user.actif === (statusFilter.value === 'true'))
  }

  return filtered.sort((a, b) => new Date(b.dateCreation) - new Date(a.dateCreation))
})

// Méthodes
const chargerUtilisateurs = async () => {
  try {
    loading.value = true
    const response = await usersAPI.getAll()
    users.value = response.data
    calculerStats()
  } catch (error) {
    console.error('Erreur lors du chargement des utilisateurs:', error)
    toast.error('Erreur lors du chargement des utilisateurs')
  } finally {
    loading.value = false
  }
}

const calculerStats = () => {
  stats.value = {
    total: users.value.length,
    actifs: users.value.filter(u => u.actif).length,
    agents: users.value.filter(u => u.role === 'AGENT').length,
    admins: users.value.filter(u => u.role === 'ADMIN').length
  }
}

const voirDetails = (user) => {
  userSelectionne.value = user
  showDetailsModal.value = true
}

const editerUtilisateur = (user) => {
  userSelectionne.value = user
  showEditModal.value = true
}

const toggleStatus = async (user) => {
  try {
    await usersAPI.toggleStatus(user.id)
    user.actif = !user.actif
    calculerStats()
    toast.success(`Utilisateur ${user.actif ? 'activé' : 'désactivé'} avec succès`)
  } catch (error) {
    console.error('Erreur lors du changement de statut:', error)
    toast.error('Erreur lors du changement de statut')
  }
}

const supprimerUtilisateur = async (userId) => {
  if (!confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
    return
  }

  try {
    await usersAPI.delete(userId)
    await chargerUtilisateurs()
    toast.success('Utilisateur supprimé avec succès')
  } catch (error) {
    console.error('Erreur lors de la suppression:', error)
    toast.error('Erreur lors de la suppression')
  }
}

const appliquerFiltres = () => {
  // Les filtres sont appliqués automatiquement via computed
}

const importUsers = () => {
  // TODO: Implémenter l'import CSV
  toast.info('Fonctionnalité d\'import à implémenter')
}

const exportUsers = () => {
  // TODO: Implémenter l'export CSV
  toast.info('Fonctionnalité d\'export à implémenter')
}

const fermerModal = () => {
  showCreateModal.value = false
  showEditModal.value = false
  userSelectionne.value = null
}

const utilisateurSauvegardee = async () => {
  await chargerUtilisateurs()
  fermerModal()
  toast.success('Utilisateur sauvegardé avec succès')
}

// Utilitaires
const getRoleLabel = (role) => {
  const labels = {
    'ADMIN': 'Administrateur',
    'AGENT': 'Agent',
    'CLIENT': 'Client'
  }
  return labels[role] || role
}

const getRoleBadgeClass = (role) => {
  const classes = {
    'ADMIN': 'bg-red-100 text-red-800',
    'AGENT': 'bg-blue-100 text-blue-800',
    'CLIENT': 'bg-green-100 text-green-800'
  }
  return `inline-flex px-2 py-1 text-xs font-semibold rounded-full ${classes[role] || 'bg-gray-100 text-gray-800'}`
}

const formatDate = (dateString) => {
  if (!dateString) return 'Jamais'
  return format(new Date(dateString), 'dd/MM/yyyy à HH:mm', { locale: fr })
}

// Lifecycle
onMounted(() => {
  chargerUtilisateurs()
})
</script> 