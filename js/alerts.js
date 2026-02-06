/**
 * MODULE ALERTES
 * Gestion des alertes locales de Camayenne
 */

const AlertsModule = (function() {
    'use strict';
    
    let alertsListElement = null;
    let noAlertsElement = null;
    let quickAlertsElement = null;
    let alertsPreviewElement = null;
    
    /**
     * Initialise le module
     */
    function initialiser() {
        alertsListElement = document.getElementById('alerts-list');
        noAlertsElement = document.getElementById('no-alerts');
        quickAlertsElement = document.getElementById('quick-alerts');
        alertsPreviewElement = document.getElementById('alerts-preview');
        
        afficherAlertes();
    }
    
    /**
     * Récupère les alertes actives
     */
    function getAlertesActives() {
        const now = new Date();
        
        return CAMAYENNE_ALERTS.filter(alert => {
            if (!alert.active) return false;
            
            const debut = new Date(alert.dateDebut);
            const fin = new Date(debut.getTime() + alert.dureeHeures * 60 * 60 * 1000);
            
            return now >= debut && now <= fin;
        }).map(alert => {
            const debut = new Date(alert.dateDebut);
            const fin = new Date(debut.getTime() + alert.dureeHeures * 60 * 60 * 1000);
            const restant = fin - new Date();
            
            return {
                ...alert,
                tempsRestant: formatTempsRestant(restant)
            };
        });
    }
    
    /**
     * Formate le temps restant
     */
    function formatTempsRestant(ms) {
        if (ms <= 0) return 'Expiré';
        
        const heures = Math.floor(ms / (1000 * 60 * 60));
        const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
        
        if (heures > 24) {
            const jours = Math.floor(heures / 24);
            return `${jours} jour${jours > 1 ? 's' : ''} restant${jours > 1 ? 's' : ''}`;
        }
        
        if (heures > 0) {
            return `${heures}h ${minutes}min restantes`;
        }
        
        return `${minutes} min restantes`;
    }
    
    /**
     * Détermine la classe CSS du type d'alerte
     */
    function getAlertClass(type) {
        switch (type) {
            case 'danger': return 'danger';
            case 'warning': return 'warning';
            case 'info': return 'info';
            default: return '';
        }
    }
    
    /**
     * Affiche les alertes
     */
    function afficherAlertes() {
        const alertes = getAlertesActives();
        
        // Liste complète
        if (alertsListElement) {
            if (alertes.length === 0) {
                alertsListElement.classList.add('hidden');
                noAlertsElement?.classList.remove('hidden');
            } else {
                alertsListElement.classList.remove('hidden');
                noAlertsElement?.classList.add('hidden');
                
                alertsListElement.innerHTML = alertes.map(alert => `
                    <div class="alert-card ${getAlertClass(alert.type)}">
                        <div class="alert-card-header">
                            <span class="alert-card-icon">${alert.icon}</span>
                            <span class="alert-card-title">${alert.titre}</span>
                        </div>
                        <p class="alert-card-description">${alert.description}</p>
                        <div class="alert-card-meta">
                            <span>⏱️ ${alert.tempsRestant}</span>
                            <span>📍 Camayenne</span>
                        </div>
                    </div>
                `).join('');
            }
        }
        
        // Aperçu sur l'accueil
        mettreAJourApercu(alertes);
    }
    
    /**
     * Met à jour l'aperçu des alertes sur l'accueil
     */
    function mettreAJourApercu(alertes) {
        if (!quickAlertsElement || !alertsPreviewElement) return;
        
        if (alertes.length === 0) {
            quickAlertsElement.classList.add('hidden');
        } else {
            quickAlertsElement.classList.remove('hidden');
            
            // Afficher les 2 premières alertes
            const preview = alertes.slice(0, 2);
            alertsPreviewElement.innerHTML = preview.map(alert => `
                <div style="margin-bottom: 4px;">
                    ${alert.icon} ${alert.titre} (${alert.tempsRestant})
                </div>
            `).join('');
        }
    }
    
    /**
     * Vérifie si l'utilisateur est proche d'une alerte
     */
    function verifierProximiteAlertes() {
        const position = GeoModule.getDernierePosition();
        if (!position) return [];
        
        const alertes = getAlertesActives();
        
        return alertes.filter(alert => {
            const distance = GeoModule.calculerDistance(
                position.lat, position.lng,
                alert.coords.lat, alert.coords.lng
            );
            return distance < 500; // 500 mètres
        });
    }
    
    /**
     * Ajoute une nouvelle alerte (pour tests/démo)
     */
    function ajouterAlerte(alerte) {
        CAMAYENNE_ALERTS.push({
            ...alerte,
            id: 'alert_' + Date.now(),
            dateDebut: new Date().toISOString(),
            active: true
        });
        afficherAlertes();
    }
    
    // API publique
    return {
        initialiser,
        afficherAlertes,
        getAlertesActives,
        verifierProximiteAlertes,
        ajouterAlerte
    };
})();