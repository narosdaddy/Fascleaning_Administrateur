<template>
  <div class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" @click="$emit('close')">
    <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white" @click.stop>
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-lg font-medium text-gray-900">Nouvelle réclamation</h3>
        <button @click="$emit('close')" class="text-gray-400 hover:text-gray-600">
          <XMarkIcon class="h-6 w-6" />
        </button>
      </div>

      <form @submit.prevent="sauvegarder" class="space-y-4">
        <!-- Titre -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Titre *
          </label>
          <input
            v-model="form.titre"
            type="text"
            required
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Titre de la réclamation"
          />
        </div>

        <!-- Description -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Description *
          </label>
          <textarea
            v-model="form.description"
            rows="4"
            required
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Description détaillée du problème..."
          ></textarea>
        </div>

        <!-- Type -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Type *
          </label>
          <select
            v-model="form.type"
            required
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Sélectionner un type</option>
            <option value="PROBLEME_COLLECTE">Problème de collecte</option>
            <option value="POINT_PLEIN">Point de collecte plein</option>
            <option value="HORAIRE">Problème d'horaire</option>
            <option value="AUTRE">Autre</option>
          </select>
        </div>

        <!-- Point de collecte -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Point de collecte
          </label>
          <select
            v-model="form.pointCollecteId"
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

        <!-- Priorité -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Priorité *
          </label>
          <select
            v-model="form.priorite"
            required
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Sélectionner une priorité</option>
            <option value="FAIBLE">Faible</option>
            <option value="MOYENNE">Moyenne</option>
            <option value="HAUTE">Haute</option>
            <option value="URGENTE">Urgente</option>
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
            <span v-else>Créer</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useToast } from 'vue-toastification'
import { reclamationsAPI, pointsCollecteAPI } from '@/services/api'
import { XMarkIcon } from '@heroicons/vue/24/outline'

const emit = defineEmits(['close', 'saved'])

const toast = useToast()

// Données réactives
const loading = ref(false)
const pointsCollecte = ref([])

// Formulaire
const form = ref({
  titre: '',
  description: '',
  type: '',
  pointCollecteId: '',
  priorite: ''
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

const sauvegarder = async () => {
  try {
    loading.value = true

    // Préparer les données
    const reclamationData = {
      titre: form.value.titre,
      description: form.value.description,
      type: form.value.type,
      pointCollecte: form.value.pointCollecteId ? { id: parseInt(form.value.pointCollecteId) } : null,
      priorite: form.value.priorite
    }

    await reclamationsAPI.create(reclamationData)
    emit('saved')
  } catch (error) {
    console.error('Erreur lors de la sauvegarde:', error)
    toast.error('Erreur lors de la sauvegarde de la réclamation')
  } finally {
    loading.value = false
  }
}

// Initialisation
onMounted(() => {
  chargerPointsCollecte()
})
</script> 