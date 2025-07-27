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
                Mettre à jour le niveau de remplissage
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
              <div>
                <label class="block text-sm font-medium text-gray-700">
                  Nouveau niveau de remplissage (%)
                </label>
                <input
                  v-model="niveau"
                  type="number"
                  min="0"
                  max="100"
                  required
                  class="input-field mt-1"
                  placeholder="0-100"
                />
                <p class="mt-1 text-sm text-gray-500">
                  Entrez un pourcentage entre 0 et 100
                </p>
              </div>

              <!-- Indicateur visuel -->
              <div class="mt-4">
                <div class="flex items-center justify-between text-sm text-gray-600 mb-2">
                  <span>Niveau actuel</span>
                  <span>{{ niveau }}%</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2">
                  <div
                    :class="getNiveauClass(niveau)"
                    class="h-2 rounded-full transition-all duration-300"
                    :style="{ width: `${niveau}%` }"
                  ></div>
                </div>
                <div class="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Vide</span>
                  <span>Plein</span>
                </div>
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
                Mise à jour...
              </div>
              <span v-else>Mettre à jour</span>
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
import { ref } from 'vue'
import { useToast } from 'vue-toastification'
import { pointsCollecteAPI } from '@/services/api'

const props = defineProps({
  pointId: {
    type: Number,
    required: true
  }
})

const emit = defineEmits(['close', 'updated'])

const toast = useToast()
const isLoading = ref(false)
const niveau = ref(0)

const getNiveauClass = (niveau) => {
  if (niveau >= 80) return 'bg-red-500'
  if (niveau >= 60) return 'bg-yellow-500'
  return 'bg-green-500'
}

const handleSubmit = async () => {
  try {
    isLoading.value = true
    
    await pointsCollecteAPI.updateNiveauRemplissage(props.pointId, parseInt(niveau.value))
    
    emit('updated')
    toast.success('Niveau de remplissage mis à jour avec succès')
  } catch (error) {
    const message = error.response?.data || 'Erreur lors de la mise à jour'
    toast.error(message)
  } finally {
    isLoading.value = false
  }
}
</script> 