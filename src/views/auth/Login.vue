<template>
  <div class="space-y-6">
    <div class="flex flex-col items-center">
      <h3 class="text-lg font-medium text-gray-900">Connexion</h3>
      <p class="mt-1 text-sm text-gray-600">
        Connectez-vous à votre compte d'administration
      </p>
    </div>

    <form @submit.prevent="handleLogin" class="space-y-4">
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
          placeholder="Entrez votre nom d'utilisateur"
          :disabled="authStore.isLoading"
        />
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
          placeholder="Entrez votre mot de passe"
          :disabled="authStore.isLoading"
        />
      </div>

      <!-- Bouton de connexion -->
      <button
        type="submit"
        class="w-full btn-primary"
        :disabled="authStore.isLoading"
      >
        <div v-if="authStore.isLoading" class="flex items-center justify-center">
          <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Connexion en cours...
        </div>
        <span v-else>Se connecter</span>
      </button>
    </form>

    <!-- Liens -->
    <div class="text-center">
      <p class="text-sm text-gray-600">
        Pas encore de compte ?
        <router-link to="/register" class="font-medium text-primary-600 hover:text-primary-500">
          Créer un compte
        </router-link>
      </p>
    </div>

    <!-- Informations de test -->
    <div class="mt-8 p-4 bg-blue-50 rounded-lg">
      <h4 class="text-sm font-medium text-blue-900 mb-2">Comptes de test :</h4>
      <div class="text-xs text-blue-700 space-y-1">
        <p><strong>Admin:</strong> admin / password</p>
        <p><strong>Agent:</strong> agent1 / password</p>
        <p><strong>Client:</strong> client1 / password</p>
      </div>
      
      <!-- Bouton de nettoyage temporaire -->
      <button
        @click="clearStorage"
        class="mt-4 w-full px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm"
      >
        🔄 Nettoyer le localStorage (Debug)
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({
  username: '',
  password: ''
})

const handleLogin = async () => {
  if (!form.username || !form.password) {
    return
  }

  const success = await authStore.login({
    username: form.username,
    password: form.password
  })

  if (success) {
    router.push('/dashboard')
  }
}

const clearStorage = () => {
  localStorage.clear()
  console.log('localStorage cleared.')
  alert('localStorage cleared.')
}
</script> 