<template>
  <div class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" @click="$emit('close')">
    <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white" @click.stop>
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-lg font-medium text-gray-900">
          {{ isEdit ? 'Modifier la tournée' : 'Nouvelle tournée' }}
        </h3>
        <button @click="$emit('close')" class="text-gray-400 hover:text-gray-600">
          <XMarkIcon class="h-6 w-6" />
        </button>
      </div>

      <form @submit.prevent="sauvegarder" class="space-y-4">
        <!-- Nom -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Nom de la tournée *
          </label>
          <input
            v-model="form.nom"
            type="text"
            required
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ex: Tournée matin centre-ville"
          />
        </div>

        <!-- Description -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            v-model="form.description"
            rows="3"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Description de la tournée..."
          ></textarea>
        </div>

        <!-- Agent -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Agent assigné
          </label>
          <select
            v-model="form.agentId"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Sélectionner un agent</option>
            <option
              v-for="agent in agents"
              :key="agent.id"
              :value="agent.id"
            >
              {{ agent.nom }} {{ agent.prenom }} - {{ agent.email }}
            </option>
          </select>
        </div>

        <!-- Points de collecte -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Points de collecte
          </label>
          <div class="border border-gray-300 rounded-md p-3 max-h-40 overflow-y-auto">
            <div v-if="pointsCollecte.length === 0" class="text-gray-500 text-sm">
              Aucun point de collecte disponible
            </div>
            <div v-else class="space-y-2">
              <label
                v-for="point in pointsCollecte"
                :key="point.id"
                class="flex items-center space-x-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  :value="point.id"
                  v-model="form.pointsCollecteIds"
                  class="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span class="text-sm">
                  {{ point.nom }} - {{ point.adresse }}
                </span>
              </label>
            </div>
          </div>
        </div>

        <!-- Date de planification -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Date de planification
          </label>
          <input
            v-model="form.datePlanification"
            type="datetime-local"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <!-- Statut -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Statut
          </label>
          <select
            v-model="form.statut"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="PLANIFIEE">Planifiée</option>
            <option value="EN_COURS">En cours</option>
            <option value="TERMINEE">Terminée</option>
            <option value="ANNULEE">Annulée</option>
          </select>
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
            <span v-else>{{ isEdit ? 'Modifier' : 'Créer' }}</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useToast } from 'vue-toastification'
import { tourneesAPI, usersAPI, pointsCollecteAPI } from '@/services/api'
import { XMarkIcon } from '@heroicons/vue/24/outline'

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

// Données réactives
const loading = ref(false)
const agents = ref([])
const pointsCollecte = ref([])

// Formulaire
const form = ref({
  nom: '',
  description: '',
  agentId: '',
  pointsCollecteIds: [],
  datePlanification: '',
  statut: 'PLANIFIEE'
})

// Méthodes
const chargerAgents = async () => {
  try {
    const response = await usersAPI.getAgents()
    agents.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des agents:', error)
    toast.error('Erreur lors du chargement des agents')
  }
}

const chargerPointsCollecte = async () => {
  try {
    const response = await pointsCollecteAPI.getActive()
    pointsCollecte.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des points de collecte:', error)
    toast.error('Erreur lors du chargement des points de collecte')
  }
}

const initialiserFormulaire = () => {
  if (props.isEdit && props.tournee) {
    form.value = {
      nom: props.tournee.nom || '',
      description: props.tournee.description || '',
      agentId: props.tournee.agent?.id || '',
      pointsCollecteIds: props.tournee.pointsCollecte?.map(p => p.id) || [],
      datePlanification: props.tournee.datePlanification ? formatDateTimeLocal(props.tournee.datePlanification) : '',
      statut: props.tournee.statut || 'PLANIFIEE'
    }
  } else {
    form.value = {
      nom: '',
      description: '',
      agentId: '',
      pointsCollecteIds: [],
      datePlanification: formatDateTimeLocal(new Date()),
      statut: 'PLANIFIEE'
    }
  }
}

const sauvegarder = async () => {
  try {
    loading.value = true

    // Préparer les données
    const tourneeData = {
      nom: form.value.nom,
      description: form.value.description,
      agent: form.value.agentId ? { id: parseInt(form.value.agentId) } : null,
      pointsCollecte: form.value.pointsCollecteIds.map(id => ({ id: parseInt(id) })),
      datePlanification: form.value.datePlanification ? new Date(form.value.datePlanification).toISOString() : null,
      statut: form.value.statut
    }

    if (props.isEdit) {
      await tourneesAPI.update(props.tournee.id, tourneeData)
    } else {
      await tourneesAPI.create(tourneeData)
    }

    emit('saved')
  } catch (error) {
    console.error('Erreur lors de la sauvegarde:', error)
    toast.error('Erreur lors de la sauvegarde de la tournée')
  } finally {
    loading.value = false
  }
}

// Utilitaires
const formatDateTimeLocal = (date) => {
  if (!date) return ''
  const d = new Date(date)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const hours = String(d.getHours()).padStart(2, '0')
  const minutes = String(d.getMinutes()).padStart(2, '0')
  return `${year}-${month}-${day}T${hours}:${minutes}`
}

// Watchers
watch(() => props.tournee, () => {
  initialiserFormulaire()
}, { immediate: true })

// Initialisation
onMounted(() => {
  chargerAgents()
  chargerPointsCollecte()
  initialiserFormulaire()
})
</script> 