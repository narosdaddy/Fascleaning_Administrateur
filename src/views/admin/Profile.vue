<template>
  <div class="space-y-6">
    <!-- En-tête -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Mon Profil</h1>
        <p class="text-gray-600">Gérez vos informations personnelles et paramètres</p>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Informations du profil -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Informations personnelles -->
        <div class="card">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-medium text-gray-900">Informations personnelles</h3>
            <button @click="editerProfil = !editerProfil" class="btn-secondary">
              {{ editerProfil ? 'Annuler' : 'Modifier' }}
            </button>
          </div>

          <form v-if="editerProfil" @submit.prevent="sauvegarderProfil" class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Prénom</label>
                <input
                  v-model="form.prenom"
                  type="text"
                  required
                  class="input-field"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Nom</label>
                <input
                  v-model="form.nom"
                  type="text"
                  required
                  class="input-field"
                />
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                v-model="form.email"
                type="email"
                required
                class="input-field"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
              <input
                v-model="form.telephone"
                type="tel"
                class="input-field"
              />
            </div>
            <div class="flex justify-end gap-3">
              <button type="button" @click="editerProfil = false" class="btn-secondary">
                Annuler
              </button>
              <button type="submit" :disabled="loading" class="btn-primary">
                <span v-if="loading">Sauvegarde...</span>
                <span v-else>Sauvegarder</span>
              </button>
            </div>
          </form>

          <div v-else class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700">Prénom</label>
                <p class="mt-1 text-sm text-gray-900">{{ profil.prenom }}</p>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700">Nom</label>
                <p class="mt-1 text-sm text-gray-900">{{ profil.nom }}</p>
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Email</label>
              <p class="mt-1 text-sm text-gray-900">{{ profil.email }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Téléphone</label>
              <p class="mt-1 text-sm text-gray-900">{{ profil.telephone || 'Non renseigné' }}</p>
            </div>
          </div>
        </div>

        <!-- Changement de mot de passe -->
        <div class="card">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Changer le mot de passe</h3>
          <form @submit.prevent="changerMotDePasse" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Mot de passe actuel</label>
              <input
                v-model="passwordForm.ancienMotDePasse"
                type="password"
                required
                class="input-field"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Nouveau mot de passe</label>
              <input
                v-model="passwordForm.nouveauMotDePasse"
                type="password"
                required
                class="input-field"
                minlength="8"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Confirmer le nouveau mot de passe</label>
              <input
                v-model="passwordForm.confirmationMotDePasse"
                type="password"
                required
                class="input-field"
                minlength="8"
              />
            </div>
            <div class="flex justify-end">
              <button type="submit" :disabled="loadingPassword" class="btn-primary">
                <span v-if="loadingPassword">Changement...</span>
                <span v-else>Changer le mot de passe</span>
              </button>
            </div>
          </form>
        </div>

        <!-- Paramètres de notification -->
        <div class="card">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Paramètres de notification</h3>
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <h4 class="text-sm font-medium text-gray-900">Notifications par email</h4>
                <p class="text-sm text-gray-500">Recevoir les notifications par email</p>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input
                  v-model="parametres.notificationsEmail"
                  type="checkbox"
                  class="sr-only peer"
                />
                <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
            <div class="flex items-center justify-between">
              <div>
                <h4 class="text-sm font-medium text-gray-900">Notifications push</h4>
                <p class="text-sm text-gray-500">Recevoir les notifications en temps réel</p>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input
                  v-model="parametres.notificationsPush"
                  type="checkbox"
                  class="sr-only peer"
                />
                <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
            <div class="flex items-center justify-between">
              <div>
                <h4 class="text-sm font-medium text-gray-900">Rapports automatiques</h4>
                <p class="text-sm text-gray-500">Recevoir les rapports hebdomadaires</p>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input
                  v-model="parametres.rapportsAutomatiques"
                  type="checkbox"
                  class="sr-only peer"
                />
                <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
            <div class="flex justify-end">
              <button @click="sauvegarderParametres" :disabled="loadingParametres" class="btn-primary">
                <span v-if="loadingParametres">Sauvegarde...</span>
                <span v-else>Sauvegarder les paramètres</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Sidebar -->
      <div class="space-y-6">
        <!-- Photo de profil -->
        <div class="card">
          <div class="text-center">
            <div class="mx-auto w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mb-4">
              <svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
              </svg>
            </div>
            <h3 class="text-lg font-medium text-gray-900">{{ profil.prenom }} {{ profil.nom }}</h3>
            <p class="text-sm text-gray-500">{{ profil.role }}</p>
            <button class="mt-3 text-sm text-blue-600 hover:text-blue-800">
              Changer la photo
            </button>
          </div>
        </div>

        <!-- Informations de compte -->
        <div class="card">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Informations de compte</h3>
          <div class="space-y-3">
            <div>
              <label class="block text-sm font-medium text-gray-700">Membre depuis</label>
              <p class="mt-1 text-sm text-gray-900">{{ formatDate(profil.dateCreation) }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Dernière connexion</label>
              <p class="mt-1 text-sm text-gray-900">{{ formatDate(profil.derniereConnexion) }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Statut</label>
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                Actif
              </span>
            </div>
          </div>
        </div>

        <!-- Activité récente -->
        <div class="card">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Activité récente</h3>
          <div class="space-y-3">
            <div v-for="activite in activitesRecentes" :key="activite.id" class="flex items-start space-x-3">
              <div class="flex-shrink-0">
                <div class="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm text-gray-900">{{ activite.description }}</p>
                <p class="text-xs text-gray-500">{{ formatDate(activite.date) }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import { useToast } from 'vue-toastification'
import { useAuthStore } from '@/stores/auth'
import { usersAPI } from '@/services/api'

const toast = useToast()
const authStore = useAuthStore()

// État
const loading = ref(false)
const loadingPassword = ref(false)
const loadingParametres = ref(false)
const editerProfil = ref(false)

// Données
const profil = ref({
  id: null,
  nom: '',
  prenom: '',
  email: '',
  telephone: '',
  role: 'ADMIN',
  dateCreation: null,
  derniereConnexion: null
})

const form = ref({
  nom: '',
  prenom: '',
  email: '',
  telephone: ''
})

const passwordForm = ref({
  ancienMotDePasse: '',
  nouveauMotDePasse: '',
  confirmationMotDePasse: ''
})

const parametres = ref({
  notificationsEmail: true,
  notificationsPush: true,
  rapportsAutomatiques: false
})

const activitesRecentes = ref([
  {
    id: 1,
    description: 'Connexion au système',
    date: new Date()
  },
  {
    id: 2,
    description: 'Modification d\'une collecte',
    date: new Date(Date.now() - 2 * 60 * 60 * 1000)
  },
  {
    id: 3,
    description: 'Création d\'une nouvelle tournée',
    date: new Date(Date.now() - 4 * 60 * 60 * 1000)
  },
  {
    id: 4,
    description: 'Export de rapport',
    date: new Date(Date.now() - 24 * 60 * 60 * 1000)
  }
])

// Méthodes
const chargerProfil = async () => {
  try {
    const response = await usersAPI.getProfile()
    profil.value = response.data
    
    // Initialiser le formulaire
    form.value = {
      nom: profil.value.nom,
      prenom: profil.value.prenom,
      email: profil.value.email,
      telephone: profil.value.telephone || ''
    }
  } catch (error) {
    console.error('Erreur lors du chargement du profil:', error)
    toast.error('Erreur lors du chargement du profil')
  }
}

const sauvegarderProfil = async () => {
  try {
    loading.value = true
    
    await usersAPI.updateProfile(form.value)
    
    // Mettre à jour le profil local
    Object.assign(profil.value, form.value)
    
    editerProfil.value = false
    toast.success('Profil mis à jour avec succès')
  } catch (error) {
    console.error('Erreur lors de la sauvegarde du profil:', error)
    toast.error('Erreur lors de la sauvegarde du profil')
  } finally {
    loading.value = false
  }
}

const changerMotDePasse = async () => {
  // Validation
  if (passwordForm.value.nouveauMotDePasse !== passwordForm.value.confirmationMotDePasse) {
    toast.error('Les mots de passe ne correspondent pas')
    return
  }
  
  if (passwordForm.value.nouveauMotDePasse.length < 8) {
    toast.error('Le mot de passe doit contenir au moins 8 caractères')
    return
  }
  
  try {
    loadingPassword.value = true
    
    await usersAPI.changePassword({
      ancienMotDePasse: passwordForm.value.ancienMotDePasse,
      nouveauMotDePasse: passwordForm.value.nouveauMotDePasse
    })
    
    // Réinitialiser le formulaire
    passwordForm.value = {
      ancienMotDePasse: '',
      nouveauMotDePasse: '',
      confirmationMotDePasse: ''
    }
    
    toast.success('Mot de passe changé avec succès')
  } catch (error) {
    console.error('Erreur lors du changement de mot de passe:', error)
    toast.error('Erreur lors du changement de mot de passe')
  } finally {
    loadingPassword.value = false
  }
}

const sauvegarderParametres = async () => {
  try {
    loadingParametres.value = true
    
    await usersAPI.updateSettings(parametres.value)
    
    toast.success('Paramètres sauvegardés avec succès')
  } catch (error) {
    console.error('Erreur lors de la sauvegarde des paramètres:', error)
    toast.error('Erreur lors de la sauvegarde des paramètres')
  } finally {
    loadingParametres.value = false
  }
}

// Utilitaires
const formatDate = (dateString) => {
  if (!dateString) return 'Non disponible'
  return format(new Date(dateString), 'dd/MM/yyyy à HH:mm', { locale: fr })
}

// Lifecycle
onMounted(() => {
  chargerProfil()
})
</script> 