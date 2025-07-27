<template>
  <div class="fixed inset-0 z-50 overflow-y-auto">
    <div class="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
      <!-- Overlay -->
      <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" @click="$emit('close')"></div>

      <!-- Modal -->
      <div class="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
        <form @submit.prevent="handleSubmit">
          <!-- Header -->
          <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-lg font-medium text-gray-900">
                {{ isEdit ? 'Modifier l\'utilisateur' : 'Nouvel utilisateur' }}
              </h3>
              <button
                type="button"
                @click="$emit('close')"
                class="text-gray-400 hover:text-gray-500"
              >
                <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>

            <!-- Formulaire -->
            <div class="space-y-4">
              <!-- Nom d'utilisateur -->
              <div>
                <label for="username" class="block text-sm font-medium text-gray-700">
                  Nom d'utilisateur *
                </label>
                <input
                  id="username"
                  v-model="form.username"
                  type="text"
                  required
                  class="input-field mt-1"
                  :disabled="isEdit"
                />
              </div>

              <!-- Nom -->
              <div>
                <label for="nom" class="block text-sm font-medium text-gray-700">
                  Nom *
                </label>
                <input
                  id="nom"
                  v-model="form.nom"
                  type="text"
                  required
                  class="input-field mt-1"
                />
              </div>

              <!-- Prénom -->
              <div>
                <label for="prenom" class="block text-sm font-medium text-gray-700">
                  Prénom *
                </label>
                <input
                  id="prenom"
                  v-model="form.prenom"
                  type="text"
                  required
                  class="input-field mt-1"
                />
              </div>

              <!-- Email -->
              <div>
                <label for="email" class="block text-sm font-medium text-gray-700">
                  Email *
                </label>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  required
                  class="input-field mt-1"
                />
              </div>

              <!-- Téléphone -->
              <div>
                <label for="telephone" class="block text-sm font-medium text-gray-700">
                  Téléphone *
                </label>
                <input
                  id="telephone"
                  v-model="form.telephone"
                  type="tel"
                  required
                  class="input-field mt-1"
                />
              </div>

              <!-- Adresse -->
              <div>
                <label for="adresse" class="block text-sm font-medium text-gray-700">
                  Adresse
                </label>
                <textarea
                  id="adresse"
                  v-model="form.adresse"
                  rows="3"
                  class="input-field mt-1"
                ></textarea>
              </div>

              <!-- Rôle -->
              <div>
                <label for="role" class="block text-sm font-medium text-gray-700">
                  Rôle *
                </label>
                <select
                  id="role"
                  v-model="form.role"
                  required
                  class="input-field mt-1"
                >
                  <option value="">Sélectionnez un rôle</option>
                  <option value="ADMIN">Administrateur</option>
                  <option value="AGENT">Agent</option>
                  <option value="CLIENT">Client</option>
                </select>
              </div>

              <!-- Mot de passe (seulement pour création) -->
              <div v-if="!isEdit">
                <label for="password" class="block text-sm font-medium text-gray-700">
                  Mot de passe *
                </label>
                <input
                  id="password"
                  v-model="form.password"
                  type="password"
                  required
                  class="input-field mt-1"
                />
              </div>

              <!-- Statut -->
              <div>
                <label class="flex items-center">
                  <input
                    v-model="form.actif"
                    type="checkbox"
                    class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <span class="ml-2 text-sm text-gray-700">Utilisateur actif</span>
                </label>
              </div>
            </div>
          </div>

          <!-- Footer -->
          <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button
              type="submit"
              class="btn-primary sm:ml-3 sm:w-auto"
              :disabled="isLoading"
            >
              <div v-if="isLoading" class="flex items-center">
                <svg class="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Sauvegarde...
              </div>
              <span v-else>{{ isEdit ? 'Modifier' : 'Créer' }}</span>
            </button>
            <button
              type="button"
              @click="$emit('close')"
              class="btn-secondary sm:mt-0 sm:w-auto"
            >
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, watch } from 'vue'
import { useToast } from 'vue-toastification'
import { usersAPI } from '@/services/api'

const props = defineProps({
  user: {
    type: Object,
    default: null
  },
  isEdit: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'saved'])

const toast = useToast()
const isLoading = ref(false)

const form = reactive({
  username: '',
  nom: '',
  prenom: '',
  email: '',
  telephone: '',
  adresse: '',
  role: '',
  password: '',
  actif: true
})

// Initialiser le formulaire avec les données de l'utilisateur en mode édition
watch(() => props.user, (user) => {
  if (user && props.isEdit) {
    Object.assign(form, {
      username: user.username || '',
      nom: user.nom || '',
      prenom: user.prenom || '',
      email: user.email || '',
      telephone: user.telephone || '',
      adresse: user.adresse || '',
      role: user.role || '',
      password: '',
      actif: user.actif !== undefined ? user.actif : true
    })
  } else {
    // Réinitialiser le formulaire pour la création
    Object.assign(form, {
      username: '',
      nom: '',
      prenom: '',
      email: '',
      telephone: '',
      adresse: '',
      role: '',
      password: '',
      actif: true
    })
  }
}, { immediate: true })

const handleSubmit = async () => {
  try {
    isLoading.value = true

    const userData = {
      username: form.username,
      nom: form.nom,
      prenom: form.prenom,
      email: form.email,
      telephone: form.telephone,
      adresse: form.adresse,
      role: form.role,
      actif: form.actif
    }

    // Ajouter le mot de passe seulement pour la création
    if (!props.isEdit && form.password) {
      userData.password = form.password
    }

    if (props.isEdit) {
      await usersAPI.update(props.user.id, userData)
    } else {
      await usersAPI.create(userData)
    }

    emit('saved')
  } catch (error) {
    const message = error.response?.data || 'Erreur lors de la sauvegarde'
    toast.error(message)
  } finally {
    isLoading.value = false
  }
}
</script> 