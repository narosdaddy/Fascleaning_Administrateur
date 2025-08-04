<template>
  <div class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" @click="$emit('close')">
    <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white" @click.stop>
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-lg font-medium text-gray-900">
          {{ mode === 'create' ? 'Nouvelle collecte' : 'Modifier la collecte' }}
        </h3>
        <button @click="$emit('close')" class="text-gray-400 hover:text-gray-600">
          <XMarkIcon class="h-6 w-6" />
        </button>
      </div>

      <form @submit.prevent="sauvegarder" class="space-y-4">
        <!-- Point de collecte -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Point de collecte *
          </label>
          <select
            v-model="form.pointCollecteId"
            required
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Sélectionner un point de collecte</option>
            <option
              v-for="point in pointsCollecte"
              :key="point.id"
              :value="point.id"
            >
              {{ point.nom }} - {{ point.adresse }}
            </option>
          </select>
        </div>

        <!-- Agent -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Agent *
          </label>
          <select
            v-model="form.agentId"
            required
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

        <!-- Tournée (optionnel) -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Tournée (optionnel)
          </label>
          <select
            v-model="form.tourneeId"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Aucune tournée</option>
            <option
              v-for="tournee in tournees"
              :key="tournee.id"
              :value="tournee.id"
            >
              {{ tournee.nom }} - {{ formatDate(tournee.datePlanification) }}
            </option>
          </select>
        </div>

        <!-- Date de collecte -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Date de collecte
          </label>
          <input
            v-model="form.dateCollecte"
            type="datetime-local"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <!-- Niveau avant collecte -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Niveau avant collecte (%)
          </label>
          <input
            v-model.number="form.niveauAvantCollecte"
            type="number"
            min="0"
            max="100"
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

        <!-- Observations -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Observations
          </label>
          <textarea
            v-model="form.observations"
            rows="3"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Observations sur la collecte..."
          ></textarea>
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
            <span v-else>{{ mode === 'create' ? 'Créer' : 'Modifier' }}</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useToast } from 'vue-toastification'
import { collectesAPI, pointsCollecteAPI, usersAPI, tourneesAPI } from '@/services/api'
import { XMarkIcon } from '@heroicons/vue/24/outline'

const props = defineProps({
  collecte: {
    type: Object,
    default: null
  },
  mode: {
    type: String,
    required: true,
    validator: (value) => ['create', 'edit'].includes(value)
  }
})

const emit = defineEmits(['close', 'saved'])

const toast = useToast()

// Données réactives
const loading = ref(false)
const pointsCollecte = ref([])
const agents = ref([])
const tournees = ref([])

// Formulaire
const form = ref({
  pointCollecteId: '',
  agentId: '',
  tourneeId: '',
  dateCollecte: '',
  niveauAvantCollecte: 0,
  statut: 'PLANIFIEE',
  observations: ''
})

// Méthodes
const chargerPointsCollecte = async () => {
  try {
    const response = await pointsCollecteAPI.getActive()
    pointsCollecte.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des points de collecte:', error)
    toast.error('Erreur lors du chargement des points de collecte')
  }
}

const chargerAgents = async () => {
  try {
    const response = await usersAPI.getAgents()
    agents.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des agents:', error)
    toast.error('Erreur lors du chargement des agents')
  }
}

const chargerTournees = async () => {
  try {
    const response = await tourneesAPI.getFutures()
    tournees.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des tournées:', error)
    toast.error('Erreur lors du chargement des tournées')
  }
}

const initialiserFormulaire = () => {
  if (props.mode === 'edit' && props.collecte) {
    form.value = {
      pointCollecteId: props.collecte.pointCollecte?.id || '',
      agentId: props.collecte.agent?.id || '',
      tourneeId: props.collecte.tournee?.id || '',
      dateCollecte: props.collecte.dateCollecte ? formatDateTimeLocal(props.collecte.dateCollecte) : '',
      niveauAvantCollecte: props.collecte.niveauAvantCollecte || 0,
      statut: props.collecte.statut || 'PLANIFIEE',
      observations: props.collecte.observations || ''
    }
  } else {
    form.value = {
      pointCollecteId: '',
      agentId: '',
      tourneeId: '',
      dateCollecte: formatDateTimeLocal(new Date()),
      niveauAvantCollecte: 0,
      statut: 'PLANIFIEE',
      observations: ''
    }
  }
}

const sauvegarder = async () => {
  try {
    loading.value = true
    console.log('=== DÉBUT SAUVEGARDE COLLECTE (FRONTEND) ===')
    console.log('Mode:', props.mode)
    console.log('Données du formulaire:', form.value)

    // Validation des données
    if (!form.value.pointCollecteId) {
      toast.error('Veuillez sélectionner un point de collecte')
      return
    }
    if (!form.value.agentId) {
      toast.error('Veuillez sélectionner un agent')
      return
    }

    // Préparer les données
    const collecteData = {
      pointCollecte: { id: parseInt(form.value.pointCollecteId) },
      agent: { id: parseInt(form.value.agentId) },
      tournee: form.value.tourneeId ? { id: parseInt(form.value.tourneeId) } : null,
      dateCollecte: form.value.dateCollecte ? new Date(form.value.dateCollecte).toISOString() : null,
      niveauAvantCollecte: form.value.niveauAvantCollecte,
      statut: form.value.statut,
      observations: form.value.observations
    }

    console.log('Données à envoyer:', collecteData)

    let response
    if (props.mode === 'create') {
      console.log('Création d\'une nouvelle collecte...')
      response = await collectesAPI.create(collecteData)
      console.log('✅ Collecte créée avec succès:', response.data)
      toast.success('Collecte créée avec succès !')
    } else {
      console.log('Mise à jour de la collecte...')
      response = await collectesAPI.update(props.collecte.id, collecteData)
      console.log('✅ Collecte mise à jour avec succès:', response.data)
      toast.success('Collecte mise à jour avec succès !')
    }

    console.log('=== FIN SAUVEGARDE COLLECTE (FRONTEND) ===')
    emit('saved')
  } catch (error) {
    console.error('❌ Erreur lors de la sauvegarde:', error)
    console.error('Détails de l\'erreur:', error.response?.data)
    
    // Messages d'erreur plus spécifiques
    if (error.response?.status === 400) {
      const errorMessage = error.response.data || 'Données invalides'
      toast.error(`Erreur de validation: ${errorMessage}`)
    } else if (error.response?.status === 401) {
      toast.error('Session expirée. Veuillez vous reconnecter.')
    } else if (error.response?.status === 403) {
      toast.error('Vous n\'avez pas les permissions nécessaires.')
    } else if (error.response?.status === 404) {
      toast.error('Ressource non trouvée.')
    } else if (error.response?.status >= 500) {
      toast.error('Erreur serveur. Veuillez réessayer plus tard.')
    } else {
      toast.error('Erreur lors de la sauvegarde de la collecte')
    }
  } finally {
    loading.value = false
  }
}

// Utilitaires
const formatDate = (date) => {
  if (!date) return 'N/A'
  return new Date(date).toLocaleDateString('fr-FR')
}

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
watch(() => props.collecte, () => {
  initialiserFormulaire()
}, { immediate: true })

// Initialisation
onMounted(() => {
  chargerPointsCollecte()
  chargerAgents()
  chargerTournees()
  initialiserFormulaire()
})
</script> 