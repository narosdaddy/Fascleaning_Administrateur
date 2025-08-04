import SockJS from 'sockjs-client'
import { Stomp } from '@stomp/stompjs'
import { useToast } from 'vue-toastification'

class WebSocketService {
  constructor() {
    this.stompClient = null
    this.connected = false
    this.subscriptions = new Map()
    this.toast = useToast()
  }

  // Se connecter au WebSocket
  connect(userId) {
    return new Promise((resolve, reject) => {
      const socket = new SockJS('http://localhost:8080/ws')
      
      // Configuration STOMP avec factory pour la reconnexion automatique
      this.stompClient = Stomp.over(socket)
      
      // Configuration pour éviter l'avertissement de factory
      this.stompClient.reconnect_delay = 5000
      this.stompClient.debug = null // Désactiver les logs de debug
      
      this.stompClient.connect(
        {
          // Headers pour éviter les problèmes CORS
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization'
        },
        (frame) => {
          console.log('Connecté au WebSocket:', frame)
          this.connected = true
          
          // S'abonner aux notifications personnelles
          this.subscribeToPersonalNotifications(userId)
          
          // S'abonner aux notifications générales
          this.subscribeToGeneralNotifications()
          
          // S'abonner aux mises à jour de statistiques
          this.subscribeToStatsUpdates()
          
          // S'abonner aux mises à jour de collectes
          this.subscribeToCollecteUpdates()
          
          // S'abonner aux mises à jour de tournées
          this.subscribeToTourneeUpdates()
          
          // S'abonner aux alertes
          this.subscribeToAlerts()
          
          resolve()
        },
        (error) => {
          console.error('Erreur de connexion WebSocket:', error)
          this.connected = false
          
          // Gestion spécifique des erreurs CORS
          if (error.includes('CORS') || error.includes('Access-Control')) {
            console.warn('Erreur CORS détectée. Vérifiez la configuration du serveur.')
          }
          
          reject(error)
        }
      )
    })
  }

  // Se déconnecter
  disconnect() {
    if (this.stompClient) {
      // Se désabonner de tous les topics
      this.subscriptions.forEach((subscription) => {
        subscription.unsubscribe()
      })
      this.subscriptions.clear()
      
      this.stompClient.disconnect()
      this.connected = false
      console.log('Déconnecté du WebSocket')
    }
  }

  // S'abonner aux notifications personnelles
  subscribeToPersonalNotifications(userId) {
    const subscription = this.stompClient.subscribe(
      `/user/${userId}/queue/notifications`,
      (message) => {
        const notification = JSON.parse(message.body)
        this.handleNotification(notification)
      }
    )
    this.subscriptions.set('personal-notifications', subscription)
  }

  // S'abonner aux notifications générales
  subscribeToGeneralNotifications() {
    const subscription = this.stompClient.subscribe(
      '/topic/notifications',
      (message) => {
        const notification = JSON.parse(message.body)
        this.handleNotification(notification)
      }
    )
    this.subscriptions.set('general-notifications', subscription)
  }

  // S'abonner aux mises à jour de statistiques
  subscribeToStatsUpdates() {
    const subscription = this.stompClient.subscribe(
      '/topic/stats',
      (message) => {
        const stats = JSON.parse(message.body)
        this.handleStatsUpdate(stats)
      }
    )
    this.subscriptions.set('stats-updates', subscription)
  }

  // S'abonner aux mises à jour de collectes
  subscribeToCollecteUpdates() {
    const subscription = this.stompClient.subscribe(
      '/topic/collectes',
      (message) => {
        const collecte = JSON.parse(message.body)
        this.handleCollecteUpdate(collecte)
      }
    )
    this.subscriptions.set('collecte-updates', subscription)
  }

  // S'abonner aux mises à jour de tournées
  subscribeToTourneeUpdates() {
    const subscription = this.stompClient.subscribe(
      '/topic/tournees',
      (message) => {
        const tournee = JSON.parse(message.body)
        this.handleTourneeUpdate(tournee)
      }
    )
    this.subscriptions.set('tournee-updates', subscription)
  }

  // S'abonner aux alertes
  subscribeToAlerts() {
    const subscription = this.stompClient.subscribe(
      '/topic/alerts',
      (message) => {
        const alert = JSON.parse(message.body)
        this.handleAlert(alert)
      }
    )
    this.subscriptions.set('alerts', subscription)
  }

  // Gérer les notifications reçues
  handleNotification(notification) {
    console.log('Nouvelle notification reçue:', notification)
    
    // Afficher une notification toast
    this.toast.info(notification.message, {
      title: notification.titre,
      timeout: 5000,
      closeOnClick: true,
      pauseOnFocusLoss: true
    })
    
    // Émettre un événement pour mettre à jour l'interface
    window.dispatchEvent(new CustomEvent('notification-received', {
      detail: notification
    }))
  }

  // Gérer les mises à jour de statistiques
  handleStatsUpdate(stats) {
    console.log('Mise à jour des statistiques:', stats)
    
    // Émettre un événement pour mettre à jour les statistiques
    window.dispatchEvent(new CustomEvent('stats-updated', {
      detail: stats
    }))
  }

  // Gérer les mises à jour de collectes
  handleCollecteUpdate(collecte) {
    console.log('Mise à jour de collecte:', collecte)
    
    // Émettre un événement pour mettre à jour les collectes
    window.dispatchEvent(new CustomEvent('collecte-updated', {
      detail: collecte
    }))
  }

  // Gérer les mises à jour de tournées
  handleTourneeUpdate(tournee) {
    console.log('Mise à jour de tournée:', tournee)
    
    // Émettre un événement pour mettre à jour les tournées
    window.dispatchEvent(new CustomEvent('tournee-updated', {
      detail: tournee
    }))
  }

  // Gérer les alertes
  handleAlert(alert) {
    console.log('Alerte reçue:', alert)
    
    // Afficher une alerte toast
    this.toast.error(alert, {
      title: 'Alerte',
      timeout: 8000,
      closeOnClick: true,
      pauseOnFocusLoss: true
    })
    
    // Émettre un événement pour l'alerte
    window.dispatchEvent(new CustomEvent('alert-received', {
      detail: alert
    }))
  }

  // Envoyer un message
  sendMessage(destination, message) {
    if (this.connected && this.stompClient) {
      this.stompClient.send(destination, {}, JSON.stringify(message))
    } else {
      console.error('WebSocket non connecté')
    }
  }

  // Vérifier si connecté
  isConnected() {
    return this.connected
  }
}

// Créer une instance singleton
const webSocketService = new WebSocketService()

export default webSocketService 