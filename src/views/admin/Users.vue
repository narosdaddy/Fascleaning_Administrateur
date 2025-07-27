<template>
  <div class="space-y-6">
    <!-- En-tête -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Gestion des utilisateurs</h1>
        <p class="text-gray-600">Gérez les comptes utilisateurs de votre système</p>
      </div>
      <button
        @click="showCreateModal = true"
        class="btn-primary"
      >
        <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
        </svg>
        Nouvel utilisateur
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
            placeholder="Rechercher par nom, email, rôle..."
            class="input-field"
            @input="handleSearch"
          />
        </div>
        <div class="sm:w-48">
          <label class="block text-sm font-medium text-gray-700 mb-1">Rôle</label>
          <select v-model="roleFilter" class="input-field" @change="handleFilter">
            <option value="">Tous les rôles</option>
            <option value="ADMIN">Administrateur</option>
            <option value="AGENT">Agent</option>
            <option value="CLIENT">Client</option>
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

    <!-- Tableau des utilisateurs -->
    <div class="card">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="table-header">Utilisateur</th>
              <th class="table-header">Email</th>
              <th class="table-header">Téléphone</th>
              <th class="table-header">Rôle</th>
              <th class="table-header">Statut</th>
              <th class="table-header">Date création</th>
              <th class="table-header">Actions</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="user in filteredUsers" :key="user.id" class="hover:bg-gray-50">
              <td class="table-cell">
                <div class="flex items-center">
                  <div class="h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <span class="text-primary-600 font-medium text-sm">
                      {{ getUserInitials(user) }}
                    </span>
                  </div>
                  <div class="ml-4">
                    <div class="text-sm font-medium text-gray-900">
                      {{ user.nom }} {{ user.prenom }}
                    </div>
                    <div class="text-sm text-gray-500">
                      @{{ user.username }}
                    </div>
                  </div>
                </div>
              </td>
              <td class="table-cell">
                <div class="text-sm text-gray-900">{{ user.email }}</div>
              </td>
              <td class="table-cell">
                <div class="text-sm text-gray-900">{{ user.telephone }}</div>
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
                  {{ formatDate(user.dateCreation) }}
                </div>
              </td>
              <td class="table-cell">
                <div class="flex items-center space-x-2">
                  <button
                    @click="editUser(user)"
                    class="text-primary-600 hover:text-primary-900"
                    title="Modifier"
                  >
                    <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                    </svg>
                  </button>
                  <button
                    v-if="!user.actif"
                    @click="activateUser(user.id)"
                    class="text-green-600 hover:text-green-900"
                    title="Activer"
                  >
                    <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </button>
                  <button
                    @click="deleteUser(user.id)"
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

      <!-- Pagination -->
      <div class="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
        <div class="flex-1 flex justify-between sm:hidden">
          <button
            @click="previousPage"
            :disabled="currentPage === 1"
            class="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            Précédent
          </button>
          <button
            @click="nextPage"
            :disabled="currentPage >= totalPages"
            class="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            Suivant
          </button>
        </div>
        <div class="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
          <div>
            <p class="text-sm text-gray-700">
              Affichage de <span class="font-medium">{{ startIndex + 1 }}</span> à <span class="font-medium">{{ endIndex }}</span> sur <span class="font-medium">{{ totalUsers }}</span> résultats
            </p>
          </div>
          <div>
            <nav class="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
              <button
                @click="previousPage"
                :disabled="currentPage === 1"
                class="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
              >
                Précédent
              </button>
              <button
                @click="nextPage"
                :disabled="currentPage >= totalPages"
                class="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
              >
                Suivant
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal de création/édition -->
    <UserModal
      v-if="showCreateModal || showEditModal"
      :user="editingUser"
      :is-edit="showEditModal"
      @close="closeModal"
      @saved="handleUserSaved"
    />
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
const isLoading = ref(false)
const searchQuery = ref('')
const roleFilter = ref('')
const statusFilter = ref('')
const currentPage = ref(1)
const itemsPerPage = ref(10)
const showCreateModal = ref(false)
const showEditModal = ref(false)
const editingUser = ref(null)

// Computed
const filteredUsers = computed(() => {
  let filtered = users.value

  // Filtre par recherche
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(user =>
      user.nom.toLowerCase().includes(query) ||
      user.prenom.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query) ||
      user.username.toLowerCase().includes(query) ||
      user.role.toLowerCase().includes(query)
    )
  }

  // Filtre par rôle
  if (roleFilter.value) {
    filtered = filtered.filter(user => user.role === roleFilter.value)
  }

  // Filtre par statut
  if (statusFilter.value !== '') {
    const isActive = statusFilter.value === 'true'
    filtered = filtered.filter(user => user.actif === isActive)
  }

  return filtered
})

const totalUsers = computed(() => filteredUsers.value.length)
const totalPages = computed(() => Math.ceil(totalUsers.value / itemsPerPage.value))
const startIndex = computed(() => (currentPage.value - 1) * itemsPerPage.value)
const endIndex = computed(() => Math.min(startIndex.value + itemsPerPage.value, totalUsers.value))

// Méthodes
const loadUsers = async () => {
  try {
    isLoading.value = true
    const response = await usersAPI.getAll()
    users.value = response.data
  } catch (error) {
    toast.error('Erreur lors du chargement des utilisateurs')
  } finally {
    isLoading.value = false
  }
}

const handleSearch = () => {
  currentPage.value = 1
}

const handleFilter = () => {
  currentPage.value = 1
}

const previousPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
  }
}

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
  }
}

const getUserInitials = (user) => {
  return `${user.prenom?.charAt(0) || ''}${user.nom?.charAt(0) || ''}`.toUpperCase()
}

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
  if (!dateString) return '-'
  return format(new Date(dateString), 'dd/MM/yyyy', { locale: fr })
}

const editUser = (user) => {
  editingUser.value = { ...user }
  showEditModal.value = true
}

const activateUser = async (userId) => {
  try {
    await usersAPI.activate(userId)
    await loadUsers()
    toast.success('Utilisateur activé avec succès')
  } catch (error) {
    toast.error('Erreur lors de l\'activation de l\'utilisateur')
  }
}

const deleteUser = async (userId) => {
  if (!confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
    return
  }

  try {
    await usersAPI.delete(userId)
    await loadUsers()
    toast.success('Utilisateur supprimé avec succès')
  } catch (error) {
    toast.error('Erreur lors de la suppression de l\'utilisateur')
  }
}

const closeModal = () => {
  showCreateModal.value = false
  showEditModal.value = false
  editingUser.value = null
}

const handleUserSaved = async () => {
  await loadUsers()
  closeModal()
  toast.success('Utilisateur sauvegardé avec succès')
}

// Lifecycle
onMounted(() => {
  loadUsers()
})
</script> 