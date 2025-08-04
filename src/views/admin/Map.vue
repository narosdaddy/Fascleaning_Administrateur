<template>
  <div class="space-y-6">
    <!-- En-tête -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Cartographie</h1>
        <p class="text-gray-600">Visualisez et gérez les points de collecte sur la carte</p>
      </div>
      <div class="flex items-center space-x-3">
        <button @click="toggleFullscreen" class="btn-secondary">
          <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"></path>
          </svg>
          Plein écran
        </button>
        <button @click="fitBounds" class="btn-secondary">
          <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
          Voir tout
        </button>
        <button @click="showCreateModal = true" class="btn-primary">
          <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
          </svg>
          Nouveau point
        </button>
      </div>
    </div>

    <!-- Contrôles de la carte -->
    <div class="card">
      <div class="flex flex-col lg:flex-row gap-4">
        <!-- Filtres -->
        <div class="flex flex-wrap gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Type de déchet</label>
            <select v-model="filtres.typeDechet" @change="appliquerFiltres" class="input-field">
              <option value="">Tous les types</option>
              <option value="ORDURES_MENAGERES">Ordures ménagères</option>
              <option value="RECYCLAGE">Recyclage</option>
              <option value="VERRE">Verre</option>
              <option value="ORGANIQUE">Organique</option>
              <option value="DANGEREUX">Dangereux</option>
            </select>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Niveau de remplissage</label>
            <select v-model="filtres.niveauRemplissage" @change="appliquerFiltres" class="input-field">
              <option value="">Tous les niveaux</option>
              <option value="0-25">0-25%</option>
              <option value="25-50">25-50%</option>
              <option value="50-75">50-75%</option>
              <option value="75-100">75-100%</option>
            </select>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Statut</label>
            <select v-model="filtres.actif" @change="appliquerFiltres" class="input-field">
              <option value="">Tous</option>
              <option value="true">Actif</option>
              <option value="false">Inactif</option>
            </select>
          </div>
        </div>

        <!-- Actions -->
        <div class="flex items-end gap-2">
          <button @click="appliquerFiltres" class="btn-primary">
            Filtrer
          </button>
          <button @click="reinitialiserFiltres" class="btn-secondary">
            Réinitialiser
          </button>
        </div>
      </div>
    </div>

    <!-- Statistiques -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div class="stat-card">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <div class="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
            </div>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-500">Points de collecte</p>
            <p class="text-2xl font-semibold text-gray-900">{{ stats.totalPoints }}</p>
          </div>
        </div>
      </div>

      <div class="stat-card">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <div class="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-500">Actifs</p>
            <p class="text-2xl font-semibold text-gray-900">{{ stats.pointsActifs }}</p>
          </div>
        </div>
      </div>

      <div class="stat-card">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <div class="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
              </svg>
            </div>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-500">Pleine capacité</p>
            <p class="text-2xl font-semibold text-gray-900">{{ stats.pointsPleins }}</p>
          </div>
        </div>
      </div>

      <div class="stat-card">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <div class="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
              </svg>
            </div>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-500">Niveau moyen</p>
            <p class="text-2xl font-semibold text-gray-900">{{ stats.niveauMoyen }}%</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Carte -->
    <div class="card p-0 overflow-hidden">
      <div id="map" class="w-full h-96 lg:h-[600px]"></div>
    </div>

    <!-- Modal de création/édition -->
    <PointCollecteModal
      v-if="showCreateModal || showEditModal"
      :point="pointSelectionne"
      :mode="showEditModal ? 'edit' : 'create'"
      @close="fermerModal"
      @saved="pointSauvegardee"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useToast } from 'vue-toastification'
import { pointsCollecteAPI, geolocalisationAPI } from '@/services/api'
import mapService from '@/services/map'
import PointCollecteModal from '@/components/PointCollecteModal.vue'

const toast = useToast()

// État
const loading = ref(false)
const showCreateModal = ref(false)
const showEditModal = ref(false)
const pointSelectionne = ref(null)

// Filtres
const filtres = ref({
  typeDechet: '',
  niveauRemplissage: '',
  actif: ''
})

// Données
const pointsCollecte = ref([])
const pointsFiltres = ref([])
const stats = ref({
  totalPoints: 0,
  pointsActifs: 0,
  pointsPleins: 0,
  niveauMoyen: 0
})

// Méthodes
const chargerPointsCollecte = async () => {
  try {
    loading.value = true
    const response = await pointsCollecteAPI.getAll()
    pointsCollecte.value = response.data || []
    appliquerFiltres()
    chargerStatistiques()
  } catch (error) {
    console.error('Erreur lors du chargement des points de collecte:', error)
    toast.error('Erreur lors du chargement des points de collecte')
  } finally {
    loading.value = false
  }
}

const chargerStatistiques = () => {
  const points = pointsCollecte.value
  
  stats.value = {
    totalPoints: points.length,
    pointsActifs: points.filter(p => p.actif).length,
    pointsPleins: points.filter(p => p.niveauRemplissage >= 80).length,
    niveauMoyen: points.length > 0 
      ? Math.round(points.reduce((sum, p) => sum + (p.niveauRemplissage || 0), 0) / points.length)
      : 0
  }
}

const appliquerFiltres = () => {
  let filtres = pointsCollecte.value

  if (filtres.typeDechet) {
    filtres = filtres.filter(p => p.typeDechet === filtres.typeDechet)
  }

  if (filtres.niveauRemplissage) {
    const [min, max] = filtres.niveauRemplissage.split('-').map(Number)
    filtres = filtres.filter(p => {
      const niveau = p.niveauRemplissage || 0
      return niveau >= min && niveau <= max
    })
  }

  if (filtres.actif !== '') {
    const actif = filtres.actif === 'true'
    filtres = filtres.filter(p => p.actif === actif)
  }

  pointsFiltres.value = filtres
  afficherPointsSurCarte()
}

const reinitialiserFiltres = () => {
  filtres.value = {
    typeDechet: '',
    niveauRemplissage: '',
    actif: ''
  }
  pointsFiltres.value = pointsCollecte.value
  afficherPointsSurCarte()
}

const afficherPointsSurCarte = () => {
  // Nettoyer les marqueurs existants
  mapService.clearMarkers()
  
  // Ajouter les nouveaux marqueurs
  pointsFiltres.value.forEach(point => {
    mapService.addPointMarker(point)
  })
  
  // Centrer la carte sur tous les points
  if (pointsFiltres.value.length > 0) {
    mapService.fitBounds()
  }
}

const toggleFullscreen = () => {
  const mapElement = document.getElementById('map')
  if (mapElement) {
    if (document.fullscreenElement) {
      document.exitFullscreen()
    } else {
      mapElement.requestFullscreen()
    }
  }
}

const fitBounds = () => {
  mapService.fitBounds()
}

const fermerModal = () => {
  showCreateModal.value = false
  showEditModal.value = false
  pointSelectionne.value = null
  // Retirer la classe modal-open du body
  document.body.classList.remove('modal-open')
}

const pointSauvegardee = async () => {
  await chargerPointsCollecte()
  fermerModal()
  toast.success('Point de collecte sauvegardé avec succès')
}

// Watcher pour gérer l'état du modal
watch([showCreateModal, showEditModal], ([createOpen, editOpen]) => {
  if (createOpen || editOpen) {
    // Ajouter la classe modal-open au body quand un modal est ouvert
    document.body.classList.add('modal-open')
  } else {
    // Retirer la classe modal-open du body quand aucun modal n'est ouvert
    document.body.classList.remove('modal-open')
  }
})

// Gestionnaires d'événements
const handleEditPoint = (event) => {
  const pointId = event.detail
  const point = pointsCollecte.value.find(p => p.id === pointId)
  if (point) {
    pointSelectionne.value = point
    showEditModal.value = true
  }
}

const handleViewPoint = (event) => {
  const pointId = event.detail
  // TODO: Implémenter la vue détaillée
  console.log('Voir le point:', pointId)
}

// Lifecycle
onMounted(async () => {
  // Initialiser la carte
  mapService.initMap('map', {
    center: [48.8566, 2.3522], // Paris
    zoom: 10
  })
  
  // Charger les données
  await chargerPointsCollecte()
  
  // Ajouter les écouteurs d'événements
  window.addEventListener('edit-point', handleEditPoint)
  window.addEventListener('view-point', handleViewPoint)
})

onUnmounted(() => {
  // Nettoyer
  mapService.destroy()
  window.removeEventListener('edit-point', handleEditPoint)
  window.removeEventListener('view-point', handleViewPoint)
})
</script>

<style scoped>
/* Styles pour la carte */
#map {
  border-radius: 0.5rem;
}

/* Styles pour les marqueurs personnalisés */
:deep(.custom-marker) {
  background: transparent;
  border: none;
}

:deep(.route-marker) {
  background: transparent;
  border: none;
}

/* S'assurer que la carte ne se superpose pas aux modals */
:deep(.leaflet-container) {
  z-index: 1 !important;
}

:deep(.leaflet-control-container) {
  z-index: 2 !important;
}

:deep(.leaflet-popup) {
  z-index: 3 !important;
}

/* Quand un modal est ouvert, réduire le z-index de la carte */
.modal-open :deep(.leaflet-container) {
  z-index: 1 !important;
}

.modal-open :deep(.leaflet-control-container) {
  z-index: 2 !important;
}

.modal-open :deep(.leaflet-popup) {
  z-index: 3 !important;
}
</style> 