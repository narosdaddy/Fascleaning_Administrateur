<template>
  <div class="space-y-6">
    <div class="text-center">
      <h3 class="text-lg font-medium text-gray-900">Créer un compte</h3>
      <p class="mt-1 text-sm text-gray-600">
        Créez votre compte d'administration
      </p>
    </div>

    <form @submit.prevent="handleRegister" class="space-y-4">
      <!-- Nom d'utilisateur -->
      <div>
        <label for="username" class="block text-sm font-medium text-gray-700">
          Nom d'utilisateur
        </label>
        <input
          id="username"
          v-model="form.username"
          type="text"
          required
          class="input-field mt-1"
          placeholder="Entrez un nom d'utilisateur"
          :disabled="authStore.isLoading"
        />
      </div>

      <!-- Nom -->
      <div>
        <label for="nom" class="block text-sm font-medium text-gray-700">
          Nom
        </label>
        <input
          id="nom"
          v-model="form.nom"
          type="text"
          required
          class="input-field mt-1"
          placeholder="Entrez votre nom"
          :disabled="authStore.isLoading"
        />
      </div>

      <!-- Prénom -->
      <div>
        <label for="prenom" class="block text-sm font-medium text-gray-700">
          Prénom
        </label>
        <input
          id="prenom"
          v-model="form.prenom"
          type="text"
          required
          class="input-field mt-1"
          placeholder="Entrez votre prénom"
          :disabled="authStore.isLoading"
        />
      </div>

      <!-- Email -->
      <div>
        <label for="email" class="block text-sm font-medium text-gray-700">
          Email
        </label>
        <input
          id="email"
          v-model="form.email"
          type="email"
          required
          class="input-field mt-1"
          placeholder="Entrez votre email"
          :disabled="authStore.isLoading"
        />
      </div>

      <!-- Téléphone -->
      <div>
        <label for="telephone" class="block text-sm font-medium text-gray-700">
          Téléphone
        </label>
        <input
          id="telephone"
          v-model="form.telephone"
          type="tel"
          required
          class="input-field mt-1"
          placeholder="Entrez votre numéro de téléphone"
          :disabled="authStore.isLoading"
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
          placeholder="Entrez votre adresse"
          :disabled="authStore.isLoading"
        ></textarea>
      </div>

      <!-- Rôle -->
      <div>
        <label for="role" class="block text-sm font-medium text-gray-700">
          Rôle
        </label>
        <select
          id="role"
          v-model="form.role"
          required
          class="input-field mt-1"
          :disabled="authStore.isLoading"
        >
          <option value="">Sélectionnez un rôle</option>
          <option value="ADMIN">Administrateur</option>
          <option value="AGENT">Agent</option>
          <option value="CLIENT">Client</option>
        </select>
      </div>

      <!-- Mot de passe -->
      <div>
        <label for="password" class="block text-sm font-medium text-gray-700">
          Mot de passe
        </label>
        <input
          id="password"
          v-model="form.password"
          type="password"
          required
          class="input-field mt-1"
          placeholder="Entrez un mot de passe"
          :disabled="authStore.isLoading"
        />
      </div>

      <!-- Confirmation du mot de passe -->
      <div>
        <label for="confirmPassword" class="block text-sm font-medium text-gray-700">
          Confirmer le mot de passe
        </label>
        <input
          id="confirmPassword"
          v-model="form.confirmPassword"
          type="password"
          required
          class="input-field mt-1"
          placeholder="Confirmez votre mot de passe"
          :disabled="authStore.isLoading"
        />
      </div>

      <!-- Bouton d'inscription -->
      <button
        type="submit"
        class="w-full btn-primary"
        :disabled="authStore.isLoading || !isFormValid"
      >
        <div v-if="authStore.isLoading" class="flex items-center justify-center">
          <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Création en cours...
        </div>
        <span v-else>Créer le compte</span>
      </button>
    </form>

    <!-- Liens -->
    <div class="text-center">
      <p class="text-sm text-gray-600">
        Déjà un compte ?
        <router-link to="/login" class="font-medium text-primary-600 hover:text-primary-500">
          Se connecter
        </router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({
  username: '',
  nom: '',
  prenom: '',
  email: '',
  telephone: '',
  adresse: '',
  role: '',
  password: '',
  confirmPassword: ''
})

const isFormValid = computed(() => {
  return form.username &&
         form.nom &&
         form.prenom &&
         form.email &&
         form.telephone &&
         form.role &&
         form.password &&
         form.confirmPassword &&
         form.password === form.confirmPassword
})

const handleRegister = async () => {
  if (!isFormValid.value) {
    return
  }

  const userData = {
    username: form.username,
    nom: form.nom,
    prenom: form.prenom,
    email: form.email,
    telephone: form.telephone,
    adresse: form.adresse,
    role: form.role,
    password: form.password
  }

  const success = await authStore.register(userData)

  if (success) {
    router.push('/dashboard')
  }
}
</script> 