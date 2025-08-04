import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Corriger les icônes Leaflet pour les marqueurs
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

class MapService {
  constructor() {
    this.map = null
    this.markers = new Map()
    this.layers = {
      points: L.layerGroup(),
      routes: L.layerGroup(),
      heatmap: null
    }
  }

  // Initialiser la carte
  initMap(elementId, options = {}) {
    const defaultOptions = {
      center: [48.8566, 2.3522], // Paris par défaut
      zoom: 10,
      zoomControl: true,
      scrollWheelZoom: true,
      doubleClickZoom: true,
      boxZoom: true,
      keyboard: true,
      dragging: true,
      touchZoom: true
    }

    const mapOptions = { ...defaultOptions, ...options }
    
    this.map = L.map(elementId, mapOptions)
    
    // Ajouter la couche OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19
    }).addTo(this.map)

    // Ajouter les couches de base
    this.map.addLayer(this.layers.points)
    this.map.addLayer(this.layers.routes)

    return this.map
  }

  // Ajouter un marqueur pour un point de collecte
  addPointMarker(point, options = {}) {
    if (!this.map) return null

    const defaultOptions = {
      title: point.nom,
      riseOnHover: true,
      riseOffset: 250
    }

    const markerOptions = { ...defaultOptions, ...options }

    // Créer l'icône personnalisée selon le type de déchet
    const icon = this.createPointIcon(point.typeDechet, point.niveauRemplissage)
    
    const marker = L.marker([point.latitude, point.longitude], {
      ...markerOptions,
      icon: icon
    })

    // Créer le popup avec les informations du point
    const popupContent = this.createPointPopup(point)
    marker.bindPopup(popupContent)

    // Ajouter le marqueur à la carte et le stocker
    marker.addTo(this.layers.points)
    this.markers.set(point.id, marker)

    return marker
  }

  // Créer une icône personnalisée pour un point de collecte
  createPointIcon(typeDechet, niveauRemplissage) {
    const colors = {
      'ORDURES_MENAGERES': '#ff6b6b',
      'RECYCLAGE': '#4ecdc4',
      'VERRE': '#45b7d1',
      'ORGANIQUE': '#96ceb4',
      'DANGEREUX': '#ffa726'
    }

    const color = colors[typeDechet] || '#666'
    const size = Math.max(20, Math.min(40, 20 + (niveauRemplissage || 0) / 2))

    return L.divIcon({
      className: 'custom-marker',
      html: `<div style="
        width: ${size}px;
        height: ${size}px;
        background-color: ${color};
        border: 2px solid white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: bold;
        font-size: 12px;
        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
      ">${Math.round(niveauRemplissage || 0)}%</div>`,
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2]
    })
  }

  // Créer le contenu du popup pour un point de collecte
  createPointPopup(point) {
    const typeLabels = {
      'ORDURES_MENAGERES': 'Ordures ménagères',
      'RECYCLAGE': 'Recyclage',
      'VERRE': 'Verre',
      'ORGANIQUE': 'Organique',
      'DANGEREUX': 'Dangereux'
    }

    const niveauClass = point.niveauRemplissage > 80 ? 'text-red-600' : 
                       point.niveauRemplissage > 60 ? 'text-orange-600' : 'text-green-600'

    return `
      <div class="p-3 min-w-[200px]">
        <h3 class="font-bold text-lg mb-2">${point.nom}</h3>
        <p class="text-gray-600 mb-2">${point.adresse}</p>
        <p class="text-sm mb-2">
          <strong>Type:</strong> ${typeLabels[point.typeDechet] || point.typeDechet}
        </p>
        <p class="text-sm mb-2">
          <strong>Niveau de remplissage:</strong> 
          <span class="${niveauClass} font-bold">${point.niveauRemplissage || 0}%</span>
        </p>
        <p class="text-sm mb-2">
          <strong>Capacité:</strong> ${point.capaciteMax || 'Non définie'}
        </p>
        ${point.description ? `<p class="text-sm text-gray-500">${point.description}</p>` : ''}
        <div class="mt-3 flex space-x-2">
          <button onclick="window.dispatchEvent(new CustomEvent('edit-point', {detail: ${point.id}}))" 
                  class="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600">
            Modifier
          </button>
          <button onclick="window.dispatchEvent(new CustomEvent('view-point', {detail: ${point.id}}))" 
                  class="bg-gray-500 text-white px-3 py-1 rounded text-sm hover:bg-gray-600">
            Détails
          </button>
        </div>
      </div>
    `
  }

  // Ajouter une route entre plusieurs points
  addRoute(points, options = {}) {
    if (!this.map || points.length < 2) return null

    const defaultOptions = {
      color: '#3b82f6',
      weight: 4,
      opacity: 0.7
    }

    const routeOptions = { ...defaultOptions, ...options }

    // Créer les coordonnées pour la route
    const coordinates = points.map(point => [point.latitude, point.longitude])
    
    const route = L.polyline(coordinates, routeOptions)
    route.addTo(this.layers.routes)

    // Ajouter des marqueurs numérotés pour l'ordre
    points.forEach((point, index) => {
      const marker = L.marker([point.latitude, point.longitude], {
        icon: L.divIcon({
          className: 'route-marker',
          html: `<div style="
            width: 30px;
            height: 30px;
            background-color: #3b82f6;
            border: 2px solid white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: bold;
            font-size: 14px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.3);
          ">${index + 1}</div>`,
          iconSize: [30, 30],
          iconAnchor: [15, 15]
        })
      })
      marker.addTo(this.layers.routes)
    })

    return route
  }

  // Centrer la carte sur un point
  centerOnPoint(latitude, longitude, zoom = 15) {
    if (this.map) {
      this.map.setView([latitude, longitude], zoom)
    }
  }

  // Centrer la carte sur tous les marqueurs
  fitBounds() {
    if (this.map && this.markers.size > 0) {
      const group = new L.featureGroup(Array.from(this.markers.values()))
      this.map.fitBounds(group.getBounds().pad(0.1))
    }
  }

  // Supprimer un marqueur
  removeMarker(pointId) {
    const marker = this.markers.get(pointId)
    if (marker) {
      marker.remove()
      this.markers.delete(pointId)
    }
  }

  // Supprimer tous les marqueurs
  clearMarkers() {
    this.markers.forEach(marker => marker.remove())
    this.markers.clear()
  }

  // Supprimer toutes les routes
  clearRoutes() {
    this.layers.routes.clearLayers()
  }

  // Mettre à jour un marqueur
  updateMarker(point) {
    this.removeMarker(point.id)
    this.addPointMarker(point)
  }

  // Ajouter un contrôle de recherche
  addSearchControl() {
    if (!this.map) return

    const searchControl = L.Control.extend({
      options: {
        position: 'topleft'
      },

      onAdd: function(map) {
        const container = L.DomUtil.create('div', 'leaflet-bar leaflet-control')
        container.innerHTML = `
          <input type="text" placeholder="Rechercher un point..." 
                 style="width: 200px; padding: 5px; border: 1px solid #ccc; border-radius: 3px;">
        `
        
        const input = container.querySelector('input')
        input.addEventListener('keypress', (e) => {
          if (e.key === 'Enter') {
            // TODO: Implémenter la recherche
            console.log('Recherche:', input.value)
          }
        })

        return container
      }
    })

    this.map.addControl(new searchControl())
  }

  // Obtenir la position actuelle de la carte
  getCurrentPosition() {
    if (!this.map) return null
    
    const center = this.map.getCenter()
    return {
      latitude: center.lat,
      longitude: center.lng,
      zoom: this.map.getZoom()
    }
  }

  // Détruire la carte
  destroy() {
    if (this.map) {
      this.map.remove()
      this.map = null
      this.markers.clear()
    }
  }
}

// Créer une instance singleton
const mapService = new MapService()

export default mapService 