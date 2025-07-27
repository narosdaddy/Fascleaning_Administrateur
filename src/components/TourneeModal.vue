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
                {{ isEdit ? 'Modifier la tournée' : 'Nouvelle tournée' }}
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
              <!-- Nom -->
              <div>
                <label class="block text-sm font-medium text-gray-700">
                  Nom de la tournée *
                </label>
                <input
                  v-model="form.nom"
                  type="text"
                  required
                  class="input-field mt-1"
                  placeholder="Ex: Tournée matin Centre-Ville"
                />
              </div>

              <!-- Description -->
              <div>
                <label class="block text-sm font-medium text-gray-700">
                  Description
                </label>
                <textarea
                  v-model="form.description"
                  rows="3"
                  class="input-field mt-1"
                  placeholder="Description détaillée de la tournée"
                ></textarea>
              </div>

              <!-- Agent assigné -->
              <div>
                <label class="block text-sm font-medium text-gray-700">
                  Agent assigné *
                </label>
                <select
                  v-model="form.agentId"
                  required
                  class="input-field mt-1"
                >
                  <option value="">Sélectionnez un agent</option>
                  <option v-for="agent in agents" :key="agent.id" :value="agent.id">
                    {{ agent.nom }} {{ agent.prenom }}
                  </option>
                </select>
              </div>

              <!-- Date de planification -->
              <div>
                <label class="block text-sm font-medium text-gray-700">
                  Date de planification *
                </label>
                <input
                  v-model="form.datePlanification"
                  type="datetime-local"
                  required
                  class="input-field mt-1"
                />
              </div>

              <!-- Statut -->
              <div>
                <label class="block text-sm font-medium text-gray-700">
                  Statut *
                </label>
                <select
                  v-model="form.statut"
                  required
                  class="input-field mt-1"
                >
                  <option value="">Sélectionnez un statut</option>
                  <option value="PLANIFIEE">Planifiée</option>
                  <option value="EN_COURS">En cours</option>
                  <option value="TERMINEE">Terminée</option>
                  <option value="ANNULEE">Annulée</option>
                </select>
              </div>

              <!-- Points de collecte -->
              <div>
                <label class="block text-sm font-medium text-gray-700">
                  Points de collecte
                </label>
                <div class="mt-2 space-y-2 max-h-32 overflow-y-auto">
                  <div
                    v-for="point in availablePoints"
                    :key="point.id"
                    class="flex items-center"
                  >
                    <input
                      :id="`point-${point.id}`"
                      v-model="selectedPoints"
                      :value="point.id"
                      type="checkbox"
                      class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    />
                    <label :for="`point-${point.id}`" class="ml-2 text-sm text-gray-700">
                      {{ point.nom }} - {{ point.adresse }}
                    </label>
                  </div>
                </div>
                <p class="mt-1 text-xs text-gray-500">
                  {{ selectedPoints.length }} point(s) sélectionné(s)
                </p>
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
import { ref, reactive, watch, onMounted } from 'vue'
import { useToast } from 'vue-toastification'
import { tourneesAPI, usersAPI, pointsCollecteAPI } from '@/services/api'

const props = defineProps({
  tournee: {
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
const agents = ref([])
const availablePoints = ref([])
const selectedPoints = ref([])

const form = reactive({
  nom: '',
  description: '',
  agentId: '',
  datePlanification: '',
  statut: 'PLANIFIEE'
})

// Initialiser le formulaire avec les données de la tournée en mode édition
watch(() => props.tournee, (tournee) => {
  if (tournee && props.isEdit) {
    Object.assign(form, {
      nom: tournee.nom || '',
      description: tournee.description || '',
      agentId: tournee.agentId || '',
      datePlanification: tournee.datePlanification ? formatDateForInput(tournee.datePlanification) : '',
      statut: tournee.statut || 'PLANIFIEE'
    })
    
    // Charger les points de collecte sélectionnés
    if (tournee.pointsCollecte) {
      selectedPoints.value = tournee.pointsCollecte.map(p => p.id)
    }
  } else {
    // Réinitialiser le formulaire pour la création
    Object.assign(form, {
      nom: '',
      description: '',
      agentId: '',
      datePlanification: '',
      statut: 'PLANIFIEE'
    })
    selectedPoints.value = []
  }
}, { immediate: true })

// Méthodes
const formatDateForInput = (dateString) => {
  const date = new Date(dateString)
  return date.toISOString().slice(0, 16)
}

const loadAgents = async () => {
  try {
    const response = await usersAPI.getAgents()
    agents.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des agents')
  }
}

const loadPoints = async () => {
  try {
    const response = await pointsCollecteAPI.getAll()
    availablePoints.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des points de collecte')
  }
}

const handleSubmit = async () => {
  try {
    isLoading.value = true

    const tourneeData = {
      nom: form.nom,
      description: form.description,
      agentId: parseInt(form.agentId),
      datePlanification: form.datePlanification,
      statut: form.statut,
      pointsCollecteIds: selectedPoints.value
    }

    if (props.isEdit) {
      await tourneesAPI.update(props.tournee.id, tourneeData)
    } else {
      await tourneesAPI.create(tourneeData)
    }

    emit('saved')
  } catch (error) {
    const message = error.response?.data || 'Erreur lors de la sauvegarde'
    toast.error(message)
  } finally {
    isLoading.value = false
  }
}

// Lifecycle
onMounted(async () => {
  await Promise.all([loadAgents(), loadPoints()])
})
</script> 