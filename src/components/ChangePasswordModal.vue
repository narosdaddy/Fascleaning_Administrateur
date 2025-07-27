<template>
  <div class="fixed inset-0 z-50 overflow-y-auto">
    <div class="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
      <!-- Overlay -->
      <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" @click="$emit('close')"></div>

      <!-- Modal -->
      <div class="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-md sm:w-full">
        <form @submit.prevent="handleSubmit">
          <!-- Header -->
          <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-lg font-medium text-gray-900">
                Changer le mot de passe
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
              <!-- Ancien mot de passe -->
              <div>
                <label class="block text-sm font-medium text-gray-700">
                  Ancien mot de passe *
                </label>
                <input
                  v-model="form.oldPassword"
                  type="password"
                  required
                  class="input-field mt-1"
                  placeholder="Votre mot de passe actuel"
                />
              </div>

              <!-- Nouveau mot de passe -->
              <div>
                <label class="block text-sm font-medium text-gray-700">
                  Nouveau mot de passe *
                </label>
                <input
                  v-model="form.newPassword"
                  type="password"
                  required
                  class="input-field mt-1"
                  placeholder="Nouveau mot de passe"
                  :class="{ 'border-red-300': !isPasswordValid }"
                />
                <p v-if="!isPasswordValid" class="mt-1 text-sm text-red-600">
                  Le mot de passe doit contenir au moins 6 caractères
                </p>
              </div>

              <!-- Confirmation du nouveau mot de passe -->
              <div>
                <label class="block text-sm font-medium text-gray-700">
                  Confirmer le nouveau mot de passe *
                </label>
                <input
                  v-model="form.confirmPassword"
                  type="password"
                  required
                  class="input-field mt-1"
                  placeholder="Confirmez le nouveau mot de passe"
                  :class="{ 'border-red-300': !isPasswordMatch }"
                />
                <p v-if="!isPasswordMatch && form.confirmPassword" class="mt-1 text-sm text-red-600">
                  Les mots de passe ne correspondent pas
                </p>
              </div>

              <!-- Indicateur de force du mot de passe -->
              <div v-if="form.newPassword" class="mt-4">
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Force du mot de passe
                </label>
                <div class="w-full bg-gray-200 rounded-full h-2">
                  <div
                    :class="getPasswordStrengthClass()"
                    class="h-2 rounded-full transition-all duration-300"
                    :style="{ width: `${getPasswordStrength()}%` }"
                  ></div>
                </div>
                <p class="mt-1 text-xs text-gray-500">
                  {{ getPasswordStrengthText() }}
                </p>
              </div>
            </div>
          </div>

          <!-- Footer -->
          <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button
              type="submit"
              class="btn-primary sm:ml-3 sm:w-auto"
              :disabled="isLoading || !isFormValid"
            >
              <div v-if="isLoading" class="flex items-center">
                <svg class="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Mise à jour...
              </div>
              <span v-else>Changer le mot de passe</span>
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
import { ref, reactive, computed } from 'vue'
import { useToast } from 'vue-toastification'
import { useAuthStore } from '@/stores/auth'

const emit = defineEmits(['close', 'saved'])

const toast = useToast()
const authStore = useAuthStore()
const isLoading = ref(false)

const form = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
})

// Computed properties
const isPasswordValid = computed(() => {
  return form.newPassword.length >= 6
})

const isPasswordMatch = computed(() => {
  return form.newPassword === form.confirmPassword
})

const isFormValid = computed(() => {
  return form.oldPassword && 
         form.newPassword && 
         form.confirmPassword && 
         isPasswordValid.value && 
         isPasswordMatch.value
})

// Méthodes
const getPasswordStrength = () => {
  const password = form.newPassword
  let strength = 0
  
  if (password.length >= 6) strength += 25
  if (password.length >= 8) strength += 25
  if (/[a-z]/.test(password)) strength += 25
  if (/[A-Z]/.test(password)) strength += 25
  if (/[0-9]/.test(password)) strength += 25
  if (/[^A-Za-z0-9]/.test(password)) strength += 25
  
  return Math.min(strength, 100)
}

const getPasswordStrengthClass = () => {
  const strength = getPasswordStrength()
  if (strength < 50) return 'bg-red-500'
  if (strength < 75) return 'bg-yellow-500'
  return 'bg-green-500'
}

const getPasswordStrengthText = () => {
  const strength = getPasswordStrength()
  if (strength < 50) return 'Faible'
  if (strength < 75) return 'Moyen'
  return 'Fort'
}

const handleSubmit = async () => {
  if (!isFormValid.value) {
    return
  }

  try {
    isLoading.value = true

    // Simuler la mise à jour du mot de passe
    // En réalité, vous appelleriez l'API pour changer le mot de passe
    await new Promise(resolve => setTimeout(resolve, 1000))

    emit('saved')
    toast.success('Mot de passe changé avec succès')
  } catch (error) {
    const message = error.response?.data || 'Erreur lors du changement de mot de passe'
    toast.error(message)
  } finally {
    isLoading.value = false
  }
}
</script> 