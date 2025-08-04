<template>
  <div class="fixed inset-0 z-[9999] overflow-y-auto">
    <div class="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
      <!-- Overlay -->
      <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity z-[9998]" @click="$emit('close')"></div>

      <!-- Modal -->
      <div class="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full relative z-[9999]">
        <form @submit.prevent="handleSubmit">
          <!-- Header -->
          <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-lg font-medium text-gray-900">
                {{ isEdit ? 'Modifier le point de collecte' : 'Nouveau point de collecte' }}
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
                  Nom *
                </label>
                <input
                  v-model="form.nom"
                  type="text"
                  required
                  class="input-field mt-1"
                  placeholder="Nom du point de collecte"
                />
              </div>

              <!-- Adresse -->
              <div>
                <label class="block text-sm font-medium text-gray-700">
                  Adresse *
                </label>
                <input
                  v-model="form.adresse"
                  type="text"
                  required
                  class="input-field mt-1"
                  placeholder="Adresse complète"
                />
              </div>

              <!-- Coordonnées GPS -->
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700">
                    Latitude *
                  </label>
                  <input
                    v-model="form.latitude"
                    type="number"
                    step="any"
                    required
                    class="input-field mt-1"
                    placeholder="48.8566"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700">
                    Longitude *
                  </label>
                  <input
                    v-model="form.longitude"
                    type="number"
                    step="any"
                    required
                    class="input-field mt-1"
                    placeholder="2.3522"
                  />
                </div>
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
                  placeholder="Description du point de collecte"
                ></textarea>
              </div>

              <!-- Type de déchet -->
              <div>
                <label class="block text-sm font-medium text-gray-700">
                  Type de déchet *
                </label>
                <select
                  v-model="form.typeDechet"
                  required
                  class="input-field mt-1"
                >
                  <option value="">Sélectionnez un type</option>
                  <option value="ORDURES_MENAGERES">Ordures ménagères</option>
                  <option value="RECYCLAGE">Recyclage</option>
                  <option value="VERRE">Verre</option>
                  <option value="ORGANIQUE">Organique</option>
                  <option value="DANGEREUX">Dangereux</option>
                </select>
              </div>

              <!-- Capacité -->
              <div>
                <label class="block text-sm font-medium text-gray-700">
                  Capacité maximale (kg)
                </label>
                <input
                  v-model="form.capaciteMax"
                  type="number"
                  class="input-field mt-1"
                  placeholder="1000"
                />
              </div>

              <!-- Niveau de remplissage -->
              <div>
                <label class="block text-sm font-medium text-gray-700">
                  Niveau de remplissage (%)
                </label>
                <input
                  v-model="form.niveauRemplissage"
                  type="number"
                  min="0"
                  max="100"
                  class="input-field mt-1"
                  placeholder="0"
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
                  <span class="ml-2 text-sm text-gray-700">Point de collecte actif</span>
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
import { pointsCollecteAPI } from '@/services/api'

const props = defineProps({
  point: {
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
  nom: '',
  adresse: '',
  latitude: '',
  longitude: '',
  description: '',
  typeDechet: '',
  capaciteMax: '',
  niveauRemplissage: 0,
  actif: true
})

// Initialiser le formulaire avec les données du point en mode édition
watch(() => props.point, (point) => {
  if (point && props.isEdit) {
    Object.assign(form, {
      nom: point.nom || '',
      adresse: point.adresse || '',
      latitude: point.latitude || '',
      longitude: point.longitude || '',
      description: point.description || '',
      typeDechet: point.typeDechet || '',
      capaciteMax: point.capaciteMax || '',
      niveauRemplissage: point.niveauRemplissage || 0,
      actif: point.actif !== undefined ? point.actif : true
    })
  } else {
    // Réinitialiser le formulaire pour la création
    Object.assign(form, {
      nom: '',
      adresse: '',
      latitude: '',
      longitude: '',
      description: '',
      typeDechet: '',
      capaciteMax: '',
      niveauRemplissage: 0,
      actif: true
    })
  }
}, { immediate: true })

const handleSubmit = async () => {
  try {
    isLoading.value = true

    const pointData = {
      nom: form.nom,
      adresse: form.adresse,
      latitude: parseFloat(form.latitude),
      longitude: parseFloat(form.longitude),
      description: form.description,
      typeDechet: form.typeDechet,
      capaciteMax: form.capaciteMax ? parseInt(form.capaciteMax) : null,
      niveauRemplissage: parseInt(form.niveauRemplissage),
      actif: form.actif
    }

    if (props.isEdit) {
      await pointsCollecteAPI.update(props.point.id, pointData)
    } else {
      await pointsCollecteAPI.create(pointData)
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