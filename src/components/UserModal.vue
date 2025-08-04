<template>
  <div class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" @click="$emit('close')">
    <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white" @click.stop>
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-lg font-medium text-gray-900">
          {{ mode === 'edit' ? 'Modifier l\'utilisateur' : 'Nouvel utilisateur' }}
        </h3>
        <button @click="$emit('close')" class="text-gray-400 hover:text-gray-600">
          <XMarkIcon class="h-6 w-6" />
        </button>
      </div>

      <form @submit.prevent="sauvegarder" class="space-y-4">
        <!-- Nom d'utilisateur -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Nom d'utilisateur *
          </label>
          <input
            v-model="form.username"
            type="text"
            required
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Nom d'utilisateur"
          />
        </div>

        <!-- Prénom et Nom -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              Prénom *
            </label>
            <input
              v-model="form.prenom"
              type="text"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Prénom"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              Nom *
            </label>
            <input
              v-model="form.nom"
              type="text"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Nom"
            />
          </div>
        </div>

        <!-- Email -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Email *
          </label>
          <input
            v-model="form.email"
            type="email"
            required
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="email@exemple.com"
          />
        </div>

        <!-- Téléphone -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Téléphone
          </label>
          <input
            v-model="form.telephone"
            type="tel"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="+33 6 12 34 56 78"
          />
        </div>

        <!-- Rôle -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Rôle *
          </label>
          <select
            v-model="form.role"
            required
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Sélectionner un rôle</option>
            <option value="ADMIN">Administrateur</option>
            <option value="AGENT">Agent</option>
            <option value="CLIENT">Client</option>
          </select>
        </div>

        <!-- Mot de passe (seulement pour la création) -->
        <div v-if="mode === 'create'">
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Mot de passe *
          </label>
          <input
            v-model="form.password"
            type="password"
            required
            minlength="8"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Mot de passe (min. 8 caractères)"
          />
        </div>

        <!-- Confirmation du mot de passe (seulement pour la création) -->
        <div v-if="mode === 'create'">
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Confirmer le mot de passe *
          </label>
          <input
            v-model="form.confirmationPassword"
            type="password"
            required
            minlength="8"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Confirmer le mot de passe"
          />
        </div>

        <!-- Statut -->
        <div>
          <label class="flex items-center">
            <input
              v-model="form.actif"
              type="checkbox"
              class="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span class="ml-2 text-sm text-gray-700">Compte actif</span>
          </label>
        </div>

        <!-- Actions -->
        <div class="flex justify-end gap-3 pt-4">
          <button
            type="button"
            @click="$emit('close')"
            class="btn-secondary"
          >
            Annuler
          </button>
          <button
            type="submit"
            :disabled="loading"
            class="btn-primary"
          >
            <span v-if="loading">Sauvegarde...</span>
            <span v-else>{{ mode === 'edit' ? 'Modifier' : 'Créer' }}</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useToast } from 'vue-toastification'
import { usersAPI } from '@/services/api'
import { XMarkIcon } from '@heroicons/vue/24/outline'

const props = defineProps({
  user: {
    type: Object,
    default: null
  },
  mode: {
    type: String,
    default: 'create'
  }
})

const emit = defineEmits(['close', 'saved'])

const toast = useToast()

// Données réactives
const loading = ref(false)

// Formulaire
const form = ref({
  username: '',
  prenom: '',
  nom: '',
  email: '',
  telephone: '',
  role: '',
  password: '',
  confirmationPassword: '',
  actif: true
})

// Méthodes
const initialiserFormulaire = () => {
  if (props.mode === 'edit' && props.user) {
    form.value = {
      username: props.user.username || '',
      prenom: props.user.prenom || '',
      nom: props.user.nom || '',
      email: props.user.email || '',
      telephone: props.user.telephone || '',
      role: props.user.role || '',
      password: '',
      confirmationPassword: '',
      actif: props.user.actif !== undefined ? props.user.actif : true
    }
  } else {
    form.value = {
      username: '',
      prenom: '',
      nom: '',
      email: '',
      telephone: '',
      role: '',
      password: '',
      confirmationPassword: '',
      actif: true
    }
  }
}

const sauvegarder = async () => {
  // Validation des champs requis
  if (!form.value.username || !form.value.username.trim()) {
    toast.error('Le nom d\'utilisateur est requis')
    return
  }
  if (!form.value.nom || !form.value.nom.trim()) {
    toast.error('Le nom est requis')
    return
  }
  if (!form.value.prenom || !form.value.prenom.trim()) {
    toast.error('Le prénom est requis')
    return
  }
  if (!form.value.email || !form.value.email.trim()) {
    toast.error('L\'email est requis')
    return
  }
  if (!form.value.role) {
    toast.error('Le rôle est requis')
    return
  }
  
  // Validation spécifique pour la création
  if (props.mode === 'create') {
    if (!form.value.password || !form.value.password.trim()) {
      toast.error('Le mot de passe est requis')
      return
    }
    
    if (form.value.password !== form.value.confirmationPassword) {
      toast.error('Les mots de passe ne correspondent pas')
      return
    }
    
    if (form.value.password.length < 8) {
      toast.error('Le mot de passe doit contenir au moins 8 caractères')
      return
    }
  }
  
  try {
    loading.value = true

    const userData = {
      username: form.value.username,
      prenom: form.value.prenom,
      nom: form.value.nom,
      email: form.value.email,
      telephone: form.value.telephone,
      role: form.value.role,
      actif: form.value.actif
    }

    if (props.mode === 'create') {
      userData.password = form.value.password
      await usersAPI.create(userData)
    } else {
      await usersAPI.update(props.user.id, userData)
    }

    emit('saved')
  } catch (error) {
    console.error('Erreur lors de la sauvegarde:', error)
    
    // Afficher le message d'erreur spécifique du backend si disponible
    if (error.response && error.response.data) {
      toast.error(error.response.data)
    } else {
      toast.error('Erreur lors de la sauvegarde de l\'utilisateur')
    }
  } finally {
    loading.value = false
  }
}

// Watchers
watch(() => props.user, () => {
  initialiserFormulaire()
}, { immediate: true })

// Initialisation
onMounted(() => {
  initialiserFormulaire()
})
</script> 