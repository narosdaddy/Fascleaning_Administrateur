<template>
  <div class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" @click="$emit('close')">
    <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white" @click.stop>
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-lg font-medium text-gray-900">Nouvelle notification</h3>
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
            placeholder="Titre de la notification"
          />
        </div>

        <!-- Message -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Message *
          </label>
          <textarea
            v-model="form.message"
            rows="4"
            required
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Contenu de la notification..."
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
            <option value="TOURNEE_ASSIGNEE">Tournée assignée</option>
            <option value="PROBLEME_DETECTE">Problème détecté</option>
            <option value="RAPPEL">Rappel</option>
            <option value="SYSTEME">Système</option>
            <option value="INFORMATION">Information</option>
          </select>
        </div>

        <!-- Destinataires -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Destinataires
          </label>
          <div class="space-y-2">
            <label class="flex items-center">
              <input
                type="radio"
                v-model="form.destinataires"
                value="all"
                class="mr-2"
              />
              <span class="text-sm">Tous les utilisateurs</span>
            </label>
            <label class="flex items-center">
              <input
                type="radio"
                v-model="form.destinataires"
                value="agents"
                class="mr-2"
              />
              <span class="text-sm">Tous les agents</span>
            </label>
            <label class="flex items-center">
              <input
                type="radio"
                v-model="form.destinataires"
                value="specific"
                class="mr-2"
              />
              <span class="text-sm">Utilisateurs spécifiques</span>
            </label>
          </div>
        </div>

        <!-- Sélection d'utilisateurs spécifiques -->
        <div v-if="form.destinataires === 'specific'">
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Sélectionner les utilisateurs
          </label>
          <div class="border border-gray-300 rounded-md p-3 max-h-40 overflow-y-auto">
            <div v-if="utilisateurs.length === 0" class="text-gray-500 text-sm">
              Aucun utilisateur disponible
            </div>
            <div v-else class="space-y-2">
              <label
                v-for="utilisateur in utilisateurs"
                :key="utilisateur.id"
                class="flex items-center space-x-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  :value="utilisateur.id"
                  v-model="form.utilisateursIds"
                  class="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span class="text-sm">
                  {{ utilisateur.nom }} {{ utilisateur.prenom }} - {{ utilisateur.email }}
                </span>
              </label>
            </div>
          </div>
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
import { notificationsAPI, usersAPI } from '@/services/api'
import { XMarkIcon } from '@heroicons/vue/24/outline'

const emit = defineEmits(['close', 'saved'])

const toast = useToast()

// Données réactives
const loading = ref(false)
const utilisateurs = ref([])

// Formulaire
const form = ref({
  titre: '',
  message: '',
  type: '',
  destinataires: 'all',
  utilisateursIds: []
})

// Méthodes
const chargerUtilisateurs = async () => {
  try {
    const response = await usersAPI.getAll()
    utilisateurs.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des utilisateurs:', error)
    toast.error('Erreur lors du chargement des utilisateurs')
  }
}

const sauvegarder = async () => {
  try {
    loading.value = true

    let notificationData = {
      titre: form.value.titre,
      message: form.value.message,
      type: form.value.type
    }

    // Créer la notification selon le type de destinataires
    if (form.value.destinataires === 'all') {
      await notificationsAPI.createSysteme(notificationData)
    } else if (form.value.destinataires === 'agents') {
      await notificationsAPI.createAgents(notificationData)
    } else if (form.value.destinataires === 'specific') {
      if (form.value.utilisateursIds.length === 0) {
        toast.error('Veuillez sélectionner au moins un utilisateur')
        return
      }
      notificationData.utilisateursIds = form.value.utilisateursIds
      await notificationsAPI.create(notificationData)
    }

    emit('saved')
  } catch (error) {
    console.error('Erreur lors de la sauvegarde:', error)
    toast.error('Erreur lors de la sauvegarde de la notification')
  } finally {
    loading.value = false
  }
}

// Initialisation
onMounted(() => {
  chargerUtilisateurs()
})
</script> 