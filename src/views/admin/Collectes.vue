<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Gestion des collectes</h1>
        <p class="text-gray-600">Suivi des opérations de collecte</p>
      </div>
      <button
        @click="showCreateModal = true"
        class="btn-primary flex items-center gap-2"
      >
        <PlusIcon class="h-5 w-5" />
        Nouvelle collecte
      </button>
    </div>

    <!-- Statistiques -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div class="card">
        <div class="flex items-center">
          <div class="p-2 bg-blue-100 rounded-lg">
            <ClipboardDocumentListIcon class="h-6 w-6 text-blue-600" />
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-600">Total collectes</p>
            <p class="text-2xl font-bold text-gray-900">{{ statistiques.total || 0 }}</p>
          </div>
        </div>
      </div>
      
      <div class="card">
        <div class="flex items-center">
          <div class="p-2 bg-green-100 rounded-lg">
            <CheckCircleIcon class="h-6 w-6 text-green-600" />
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-600">Terminées</p>
            <p class="text-2xl font-bold text-gray-900">{{ statistiques.terminees || 0 }}</p>
          </div>
        </div>
      </div>
      
      <div class="card">
        <div class="flex items-center">
          <div class="p-2 bg-yellow-100 rounded-lg">
            <ClockIcon class="h-6 w-6 text-yellow-600" />
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-600">En cours</p>
            <p class="text-2xl font-bold text-gray-900">{{ statistiques.enCours || 0 }}</p>
          </div>
        </div>
      </div>
      
      <div class="card">
        <div class="flex items-center">
          <div class="p-2 bg-purple-100 rounded-lg">
            <ScaleIcon class="h-6 w-6 text-purple-600" />
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-600">Quantité totale</p>
            <p class="text-2xl font-bold text-gray-900">{{ (statistiques.quantiteTotale || 0).toFixed(1) }} kg</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Filtres -->
    <div class="card">
      <div class="flex flex-wrap gap-4 items-center">
        <div class="flex-1 min-w-64">
          <label class="block text-sm font-medium text-gray-700 mb-1">Recherche</label>
          <input
            v-model="filtres.recherche"
            type="text"
            placeholder="Rechercher par point de collecte, agent..."
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div class="min-w-48">
          <label class="block text-sm font-medium text-gray-700 mb-1">Statut</label>
          <select
            v-model="filtres.statut"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Tous les statuts</option>
            <option value="PLANIFIEE">Planifiée</option>
            <option value="EN_COURS">En cours</option>
            <option value="TERMINEE">Terminée</option>
            <option value="ANNULEE">Annulée</option>
          </select>
        </div>
        
        <div class="min-w-48">
          <label class="block text-sm font-medium text-gray-700 mb-1">Période</label>
          <select
            v-model="filtres.periode"
            @change="appliquerFiltres"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Toutes les périodes</option>
            <option value="jour">Aujourd'hui</option>
            <option value="semaine">Cette semaine</option>
            <option value="mois">Ce mois</option>
          </select>
        </div>
        
        <div class="flex gap-2">
          <button
            @click="appliquerFiltres"
            class="btn-primary"
          >
            Filtrer
          </button>
          <button
            @click="reinitialiserFiltres"
            class="btn-secondary"
          >
            Réinitialiser
          </button>
        </div>
      </div>
    </div>

    <!-- Tableau des collectes -->
    <div class="card">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Point de collecte
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Agent
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Quantité
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Statut
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="collecte in collectesFiltrees" :key="collecte.id" class="hover:bg-gray-50">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-medium text-gray-900">
                  {{ collecte.pointCollecte?.nom || 'N/A' }}
                </div>
                <div class="text-sm text-gray-500">
                  {{ collecte.pointCollecte?.adresse || 'N/A' }}
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-medium text-gray-900">
                  {{ collecte.agent?.nom }} {{ collecte.agent?.prenom }}
                </div>
                <div class="text-sm text-gray-500">
                  {{ collecte.agent?.email }}
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-gray-900">
                  {{ formatDate(collecte.dateCollecte) }}
                </div>
                <div class="text-sm text-gray-500">
                  {{ formatHeure(collecte.dateCollecte) }}
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-medium text-gray-900">
                  {{ collecte.quantiteCollectee ? `${collecte.quantiteCollectee} kg` : 'N/A' }}
                </div>
                <div class="text-sm text-gray-500">
                  Niveau: {{ collecte.niveauAvantCollecte }}% → {{ collecte.niveauApresCollecte || 0 }}%
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span :class="getStatutBadgeClass(collecte.statut)">
                  {{ getStatutLabel(collecte.statut) }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <div class="flex gap-2">
                  <button
                    v-if="collecte.statut === 'PLANIFIEE'"
                    @click="demarrerCollecte(collecte.id)"
                    class="text-blue-600 hover:text-blue-900"
                    title="Démarrer"
                  >
                    <PlayIcon class="h-4 w-4" />
                  </button>
                  <button
                    v-if="collecte.statut === 'EN_COURS'"
                    @click="terminerCollecte(collecte.id)"
                    class="text-green-600 hover:text-green-900"
                    title="Terminer"
                  >
                    <CheckIcon class="h-4 w-4" />
                  </button>
                  <button
                    v-if="['PLANIFIEE', 'EN_COURS'].includes(collecte.statut)"
                    @click="annulerCollecte(collecte.id)"
                    class="text-red-600 hover:text-red-900"
                    title="Annuler"
                  >
                    <XMarkIcon class="h-4 w-4" />
                  </button>
                  <button
                    @click="voirDetails(collecte)"
                    class="text-gray-600 hover:text-gray-900"
                    title="Voir détails"
                  >
                    <EyeIcon class="h-4 w-4" />
                  </button>
                  <button
                    @click="editerCollecte(collecte)"
                    class="text-indigo-600 hover:text-indigo-900"
                    title="Éditer"
                  >
                    <PencilIcon class="h-4 w-4" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <!-- Pagination -->
      <div class="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
        <div class="flex-1 flex justify-between sm:hidden">
          <button
            @click="pagePrecedente"
            :disabled="page === 1"
            class="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
          >
            Précédent
          </button>
          <button
            @click="pageSuivante"
            :disabled="page >= totalPages"
            class="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
          >
            Suivant
          </button>
        </div>
        <div class="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
          <div>
            <p class="text-sm text-gray-700">
              Affichage de <span class="font-medium">{{ (page - 1) * itemsParPage + 1 }}</span> à 
              <span class="font-medium">{{ Math.min(page * itemsParPage, totalItems) }}</span> sur 
              <span class="font-medium">{{ totalItems }}</span> résultats
            </p>
          </div>
          <div>
            <nav class="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
              <button
                @click="pagePrecedente"
                :disabled="page === 1"
                class="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
              >
                <ChevronLeftIcon class="h-5 w-5" />
              </button>
              <button
                v-for="pageNum in pagesVisibles"
                :key="pageNum"
                @click="allerAPage(pageNum)"
                :class="[
                  'relative inline-flex items-center px-4 py-2 border text-sm font-medium',
                  pageNum === page
                    ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                    : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                ]"
              >
                {{ pageNum }}
              </button>
              <button
                @click="pageSuivante"
                :disabled="page >= totalPages"
                class="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
              >
                <ChevronRightIcon class="h-5 w-5" />
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal de création/édition -->
    <CollecteModal
      v-if="showCreateModal || showEditModal"
      :collecte="collecteSelectionnee"
      :mode="showCreateModal ? 'create' : 'edit'"
      @close="fermerModal"
      @saved="collecteSauvegardee"
    />

    <!-- Modal de détails -->
    <div
      v-if="showDetailsModal"
      class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50"
      @click="showDetailsModal = false"
    >
      <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white" @click.stop>
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-lg font-medium text-gray-900">Détails de la collecte</h3>
          <button @click="showDetailsModal = false" class="text-gray-400 hover:text-gray-600">
            <XMarkIcon class="h-6 w-6" />
          </button>
        </div>
        
        <div v-if="collecteSelectionnee" class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700">Point de collecte</label>
              <p class="mt-1 text-sm text-gray-900">{{ collecteSelectionnee.pointCollecte?.nom }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Agent</label>
              <p class="mt-1 text-sm text-gray-900">{{ collecteSelectionnee.agent?.nom }} {{ collecteSelectionnee.agent?.prenom }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Date de collecte</label>
              <p class="mt-1 text-sm text-gray-900">{{ formatDate(collecteSelectionnee.dateCollecte) }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Statut</label>
              <p class="mt-1">
                <span :class="getStatutBadgeClass(collecteSelectionnee.statut)">
                  {{ getStatutLabel(collecteSelectionnee.statut) }}
                </span>
              </p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Quantité collectée</label>
              <p class="mt-1 text-sm text-gray-900">{{ collecteSelectionnee.quantiteCollectee ? `${collecteSelectionnee.quantiteCollectee} kg` : 'N/A' }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Niveau avant/après</label>
              <p class="mt-1 text-sm text-gray-900">{{ collecteSelectionnee.niveauAvantCollecte }}% → {{ collecteSelectionnee.niveauApresCollecte || 0 }}%</p>
            </div>
          </div>
          
          <div v-if="collecteSelectionnee.observations">
            <label class="block text-sm font-medium text-gray-700">Observations</label>
            <p class="mt-1 text-sm text-gray-900">{{ collecteSelectionnee.observations }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useToast } from 'vue-toastification'
import { collectesAPI, pointsCollecteAPI, usersAPI } from '@/services/api'
import {
  PlusIcon,
  ClipboardDocumentListIcon,
  CheckCircleIcon,
  ClockIcon,
  ScaleIcon,
  PlayIcon,
  CheckIcon,
  XMarkIcon,
  EyeIcon,
  PencilIcon,
  ChevronLeftIcon,
  ChevronRightIcon
} from '@heroicons/vue/24/outline'
import CollecteModal from '@/components/CollecteModal.vue'

const toast = useToast()

// Données réactives
const collectes = ref([])
const statistiques = ref({})
const loading = ref(false)
const showCreateModal = ref(false)
const showEditModal = ref(false)
const showDetailsModal = ref(false)
const collecteSelectionnee = ref(null)

// Filtres et pagination
const filtres = ref({
  recherche: '',
  statut: '',
  periode: ''
})
const page = ref(1)
const itemsParPage = ref(10)
const totalItems = ref(0)

// Computed properties
const collectesFiltrees = computed(() => {
  let resultat = collectes.value

  if (filtres.value.recherche) {
    const recherche = filtres.value.recherche.toLowerCase()
    resultat = resultat.filter(collecte => 
      collecte.pointCollecte?.nom?.toLowerCase().includes(recherche) ||
      collecte.agent?.nom?.toLowerCase().includes(recherche) ||
      collecte.agent?.prenom?.toLowerCase().includes(recherche)
    )
  }

  if (filtres.value.statut) {
    resultat = resultat.filter(collecte => collecte.statut === filtres.value.statut)
  }

  return resultat
})

const totalPages = computed(() => Math.ceil(totalItems.value / itemsParPage.value))

const pagesVisibles = computed(() => {
  const pages = []
  const debut = Math.max(1, page.value - 2)
  const fin = Math.min(totalPages.value, page.value + 2)
  
  for (let i = debut; i <= fin; i++) {
    pages.push(i)
  }
  
  return pages
})

// Méthodes
const chargerCollectes = async () => {
  try {
    loading.value = true
    const response = await collectesAPI.getAll()
    collectes.value = response.data
    totalItems.value = response.data.length
  } catch (error) {
    console.error('Erreur lors du chargement des collectes:', error)
    toast.error('Erreur lors du chargement des collectes')
  } finally {
    loading.value = false
  }
}

const chargerStatistiques = async () => {
  try {
    const response = await collectesAPI.getStatistiques()
    statistiques.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des statistiques:', error)
  }
}

const appliquerFiltres = async () => {
  try {
    loading.value = true
    let response

    switch (filtres.value.periode) {
      case 'jour':
        response = await collectesAPI.getDuJour()
        break
      case 'semaine':
        response = await collectesAPI.getDeLaSemaine()
        break
      case 'mois':
        response = await collectesAPI.getDuMois()
        break
      default:
        response = await collectesAPI.getAll()
    }

    collectes.value = response.data
    totalItems.value = response.data.length
    page.value = 1
  } catch (error) {
    console.error('Erreur lors de l\'application des filtres:', error)
    toast.error('Erreur lors de l\'application des filtres')
  } finally {
    loading.value = false
  }
}

const reinitialiserFiltres = () => {
  filtres.value = {
    recherche: '',
    statut: '',
    periode: ''
  }
  chargerCollectes()
}

const demarrerCollecte = async (id) => {
  try {
    await collectesAPI.demarrer(id)
    toast.success('Collecte démarrée avec succès')
    chargerCollectes()
    chargerStatistiques()
  } catch (error) {
    console.error('Erreur lors du démarrage de la collecte:', error)
    toast.error('Erreur lors du démarrage de la collecte')
  }
}

const terminerCollecte = async (id) => {
  try {
    const quantite = prompt('Quantité collectée (en kg):')
    const observations = prompt('Observations (optionnel):')
    
    if (quantite) {
      await collectesAPI.terminer(id, {
        quantiteCollectee: parseFloat(quantite),
        observations: observations || ''
      })
      toast.success('Collecte terminée avec succès')
      chargerCollectes()
      chargerStatistiques()
    }
  } catch (error) {
    console.error('Erreur lors de la finalisation de la collecte:', error)
    toast.error('Erreur lors de la finalisation de la collecte')
  }
}

const annulerCollecte = async (id) => {
  try {
    const raison = prompt('Raison de l\'annulation:')
    if (raison) {
      await collectesAPI.annuler(id, { raison })
      toast.success('Collecte annulée avec succès')
      chargerCollectes()
      chargerStatistiques()
    }
  } catch (error) {
    console.error('Erreur lors de l\'annulation de la collecte:', error)
    toast.error('Erreur lors de l\'annulation de la collecte')
  }
}

const voirDetails = (collecte) => {
  collecteSelectionnee.value = collecte
  showDetailsModal.value = true
}

const editerCollecte = (collecte) => {
  collecteSelectionnee.value = collecte
  showEditModal.value = true
}

const fermerModal = () => {
  showCreateModal.value = false
  showEditModal.value = false
  collecteSelectionnee.value = null
}

const collecteSauvegardee = () => {
  fermerModal()
  chargerCollectes()
  chargerStatistiques()
  toast.success('Collecte sauvegardée avec succès')
}

// Pagination
const pagePrecedente = () => {
  if (page.value > 1) {
    page.value--
  }
}

const pageSuivante = () => {
  if (page.value < totalPages.value) {
    page.value++
  }
}

const allerAPage = (pageNum) => {
  page.value = pageNum
}

// Utilitaires
const formatDate = (date) => {
  if (!date) return 'N/A'
  return new Date(date).toLocaleDateString('fr-FR')
}

const formatHeure = (date) => {
  if (!date) return 'N/A'
  return new Date(date).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
}

const getStatutLabel = (statut) => {
  const labels = {
    'PLANIFIEE': 'Planifiée',
    'EN_COURS': 'En cours',
    'TERMINEE': 'Terminée',
    'ANNULEE': 'Annulée'
  }
  return labels[statut] || statut
}

const getStatutBadgeClass = (statut) => {
  const classes = {
    'PLANIFIEE': 'inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800',
    'EN_COURS': 'inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800',
    'TERMINEE': 'inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800',
    'ANNULEE': 'inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800'
  }
  return classes[statut] || 'inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800'
}

// Initialisation
onMounted(() => {
  chargerCollectes()
  chargerStatistiques()
})
</script> 