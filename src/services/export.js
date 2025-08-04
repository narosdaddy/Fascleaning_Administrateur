import { exportAPI } from './api'
import { format } from 'date-fns'

class ExportService {
  /**
   * Télécharger un fichier blob
   */
  downloadBlob(blob, filename) {
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
  }

  /**
   * Formater une date pour l'API
   */
  formatDateForAPI(date) {
    return format(date, "yyyy-MM-dd'T'HH:mm:ss")
  }

  /**
   * Exporter les collectes en PDF
   */
  async exportCollectesPDF(dateDebut, dateFin) {
    try {
      const response = await exportAPI.exportCollectesPDF(
        this.formatDateForAPI(dateDebut),
        this.formatDateForAPI(dateFin)
      )
      
      const filename = `collectes_${format(dateDebut, 'yyyy-MM-dd')}_${format(dateFin, 'yyyy-MM-dd')}.pdf`
      this.downloadBlob(response.data, filename)
      
      return { success: true, message: 'Export PDF des collectes réussi' }
    } catch (error) {
      console.error('Erreur lors de l\'export PDF des collectes:', error)
      return { success: false, message: 'Erreur lors de l\'export PDF' }
    }
  }

  /**
   * Exporter les collectes en Excel
   */
  async exportCollectesExcel(dateDebut, dateFin) {
    try {
      const response = await exportAPI.exportCollectesExcel(
        this.formatDateForAPI(dateDebut),
        this.formatDateForAPI(dateFin)
      )
      
      const filename = `collectes_${format(dateDebut, 'yyyy-MM-dd')}_${format(dateFin, 'yyyy-MM-dd')}.xlsx`
      this.downloadBlob(response.data, filename)
      
      return { success: true, message: 'Export Excel des collectes réussi' }
    } catch (error) {
      console.error('Erreur lors de l\'export Excel des collectes:', error)
      return { success: false, message: 'Erreur lors de l\'export Excel' }
    }
  }

  /**
   * Exporter les tournées en PDF
   */
  async exportTourneesPDF(dateDebut, dateFin) {
    try {
      const response = await exportAPI.exportTourneesPDF(
        this.formatDateForAPI(dateDebut),
        this.formatDateForAPI(dateFin)
      )
      
      const filename = `tournees_${format(dateDebut, 'yyyy-MM-dd')}_${format(dateFin, 'yyyy-MM-dd')}.pdf`
      this.downloadBlob(response.data, filename)
      
      return { success: true, message: 'Export PDF des tournées réussi' }
    } catch (error) {
      console.error('Erreur lors de l\'export PDF des tournées:', error)
      return { success: false, message: 'Erreur lors de l\'export PDF' }
    }
  }

  /**
   * Exporter les tournées en Excel
   */
  async exportTourneesExcel(dateDebut, dateFin) {
    try {
      const response = await exportAPI.exportTourneesExcel(
        this.formatDateForAPI(dateDebut),
        this.formatDateForAPI(dateFin)
      )
      
      const filename = `tournees_${format(dateDebut, 'yyyy-MM-dd')}_${format(dateFin, 'yyyy-MM-dd')}.xlsx`
      this.downloadBlob(response.data, filename)
      
      return { success: true, message: 'Export Excel des tournées réussi' }
    } catch (error) {
      console.error('Erreur lors de l\'export Excel des tournées:', error)
      return { success: false, message: 'Erreur lors de l\'export Excel' }
    }
  }

  /**
   * Exporter les points de collecte en PDF
   */
  async exportPointsCollectePDF() {
    try {
      const response = await exportAPI.exportPointsCollectePDF()
      
      const filename = `points_collecte_${format(new Date(), 'yyyy-MM-dd')}.pdf`
      this.downloadBlob(response.data, filename)
      
      return { success: true, message: 'Export PDF des points de collecte réussi' }
    } catch (error) {
      console.error('Erreur lors de l\'export PDF des points de collecte:', error)
      return { success: false, message: 'Erreur lors de l\'export PDF' }
    }
  }

  /**
   * Exporter les points de collecte en Excel
   */
  async exportPointsCollecteExcel() {
    try {
      const response = await exportAPI.exportPointsCollecteExcel()
      
      const filename = `points_collecte_${format(new Date(), 'yyyy-MM-dd')}.xlsx`
      this.downloadBlob(response.data, filename)
      
      return { success: true, message: 'Export Excel des points de collecte réussi' }
    } catch (error) {
      console.error('Erreur lors de l\'export Excel des points de collecte:', error)
      return { success: false, message: 'Erreur lors de l\'export Excel' }
    }
  }

  /**
   * Exporter un rapport complet en PDF
   */
  async exportRapportCompletPDF(dateDebut, dateFin) {
    try {
      const response = await exportAPI.exportRapportCompletPDF(
        this.formatDateForAPI(dateDebut),
        this.formatDateForAPI(dateFin)
      )
      
      const filename = `rapport_complet_${format(dateDebut, 'yyyy-MM-dd')}_${format(dateFin, 'yyyy-MM-dd')}.pdf`
      this.downloadBlob(response.data, filename)
      
      return { success: true, message: 'Export du rapport complet réussi' }
    } catch (error) {
      console.error('Erreur lors de l\'export du rapport complet:', error)
      return { success: false, message: 'Erreur lors de l\'export du rapport' }
    }
  }

  /**
   * Exporter les données actuelles de la page
   */
  async exportCurrentPageData(pageType, data, dateDebut = null, dateFin = null) {
    switch (pageType) {
      case 'collectes':
        if (dateDebut && dateFin) {
          return await this.exportCollectesExcel(dateDebut, dateFin)
        }
        break
      case 'tournees':
        if (dateDebut && dateFin) {
          return await this.exportTourneesExcel(dateDebut, dateFin)
        }
        break
      case 'points-collecte':
        return await this.exportPointsCollectePDF()
      default:
        return { success: false, message: 'Type de page non supporté' }
    }
  }
}

// Créer une instance singleton
const exportService = new ExportService()

export default exportService 