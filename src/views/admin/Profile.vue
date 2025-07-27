<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold text-gray-900">Mon profil</h1>
      <p class="text-gray-600">Gérez vos informations personnelles</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Informations du profil -->
      <div class="lg:col-span-2">
        <div class="card">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Informations personnelles</h3>
          <form @submit.prevent="updateProfile" class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700">Nom</label>
                <input
                  v-model="form.nom"
                  type="text"
                  class="input-field mt-1"
                  required
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700">Prénom</label>
                <input
                  v-model="form.prenom"
                  type="text"
                  class="input-field mt-1"
                  required
                />
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700">Email</label>
              <input
                v-model="form.email"
                type="email"
                class="input-field mt-1"
                required
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700">Téléphone</label>
              <input
                v-model="form.telephone"
                type="tel"
                class="input-field mt-1"
                required
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700">Adresse</label>
              <textarea
                v-model="form.adresse"
                rows="3"
                class="input-field mt-1"
              ></textarea>
            </div>

            <div class="flex justify-end">
              <button
                type="submit"
                class="btn-primary"
                :disabled="authStore.isLoading"
              >
                <div v-if="authStore.isLoading" class="flex items-center">
                  <svg class="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Sauvegarde...
                </div>
                <span v-else>Sauvegarder</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Carte du profil -->
      <div class="lg:col-span-1">
        <div class="card">
          <div class="text-center">
            <div class="mx-auto h-24 w-24 bg-primary-100 rounded-full flex items-center justify-center">
              <span class="text-primary-600 font-bold text-2xl">
                {{ userInitials }}
              </span>
            </div>
            <h3 class="mt-4 text-lg font-medium text-gray-900">
              {{ authStore.user?.nom }} {{ authStore.user?.prenom }}
            </h3>
            <p class="text-sm text-gray-500">@{{ authStore.user?.username }}</p>
            <div class="mt-4">
              <span :class="getRoleBadgeClass(authStore.user?.role)">
                {{ getRoleLabel(authStore.user?.role) }}
              </span>
            </div>
          </div>

          <div class="mt-6 border-t border-gray-200 pt-6">
            <dl class="space-y-4">
              <div>
                <dt class="text-sm font-medium text-gray-500">Membre depuis</dt>
                <dd class="text-sm text-gray-900">
                  {{ formatDate(authStore.user?.dateCreation) }}
                </dd>
              </div>
              <div>
                <dt class="text-sm font-medium text-gray-500">Dernière connexion</dt>
                <dd class="text-sm text-gray-900">
                  {{ formatDate(authStore.user?.derniereConnexion) }}
                </dd>
              </div>
              <div>
                <dt class="text-sm font-medium text-gray-500">Statut</dt>
                <dd class="text-sm">
                  <span :class="authStore.user?.actif ? 'text-green-600' : 'text-red-600'">
                    {{ authStore.user?.actif ? 'Actif' : 'Inactif' }}
                  </span>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <!-- Actions rapides -->
        <div class="card mt-6">
          <h4 class="text-sm font-medium text-gray-900 mb-4">Actions rapides</h4>
          <div class="space-y-2">
            <button
              @click="showChangePasswordModal = true"
              class="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md"
            >
              Changer le mot de passe
            </button>
            <button
              @click="logout"
              class="w-full text-left px-3 py-2 text-sm text-red-700 hover:bg-red-50 rounded-md"
            >
              Se déconnecter
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal changement de mot de passe -->
    <ChangePasswordModal
      v-if="showChangePasswordModal"
      @close="showChangePasswordModal = false"
      @saved="handlePasswordChanged"
    />
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import { useAuthStore } from '@/stores/auth'
import ChangePasswordModal from '@/components/ChangePasswordModal.vue'

const router = useRouter()
const authStore = useAuthStore()

const showChangePasswordModal = ref(false)

const form = reactive({
  nom: '',
  prenom: '',
  email: '',
  telephone: '',
  adresse: ''
})

// Computed
const userInitials = computed(() => {
  const user = authStore.user
  if (!user) return 'U'
  return `${user.prenom?.charAt(0) || ''}${user.nom?.charAt(0) || ''}`.toUpperCase()
})

// Méthodes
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
  if (!dateString) return 'Non disponible'
  return format(new Date(dateString), 'dd/MM/yyyy', { locale: fr })
}

const updateProfile = async () => {
  const success = await authStore.updateProfile(form)
  if (success) {
    // Le profil a été mis à jour avec succès
  }
}

const logout = () => {
  authStore.logout()
  router.push('/login')
}

const handlePasswordChanged = () => {
  showChangePasswordModal.value = false
}

// Initialiser le formulaire avec les données de l'utilisateur
watch(() => authStore.user, (user) => {
  if (user) {
    Object.assign(form, {
      nom: user.nom || '',
      prenom: user.prenom || '',
      email: user.email || '',
      telephone: user.telephone || '',
      adresse: user.adresse || ''
    })
  }
}, { immediate: true })
</script> 