/**
 * APPLICATION PRINCIPALE PWA CAMAYENNE
 */

const App = (function() {
    'use strict';
    
    // État de l'application
    const state = {
        isOnline: navigator.onLine,
        currentView: 'accueil',
        position: null,
        adresse: null,
        isLoading: true
    };
    
    // Éléments DOM
    const elements = {
        splashScreen: null,
        app: null,
        positionStatus: null,
        positionAddress: null,
        addressText: null,
        addressCoords: null,
        btnShare: null,
        btnShowMap: null,
        btnRefresh: null,
        connectionStatus: null,
        offlineBanner: null,
        outOfZone: null
    };
    
    /**
     * Initialise l'application
     */
    async function initialiser() {
        console.log('🚀 Initialisation PWA Camayenne...');
        
        // Récupérer les éléments DOM
        cacheElements();
        
        // Initialiser les modules
        ShareModule.initialiser();
        PlacesModule.initialiser();
        AlertsModule.initialiser();
        
        // Configurer les événements
        configurerEvenements();
        
        // Gérer la connectivité
        configurerConnectivite();
        
        // Enregistrer le Service Worker
        await enregistrerServiceWorker();
        
        // Obtenir la position initiale
        await obtenirPositionInitiale();
        
        // Masquer le splash screen
        masquerSplashScreen();
    }
    
    /**
     * Cache les références aux éléments DOM
     */
    function cacheElements() {
        elements.splashScreen = document.getElementById('splash-screen');
        elements.app = document.getElementById('app');
        elements.positionStatus = document.getElementById('position-status');
        elements.positionAddress = document.getElementById('position-address');
        elements.addressText = document.getElementById('address-text');
        elements.addressCoords = document.getElementById('address-coords');
        elements.btnShare = document.getElementById('btn-share');
        elements.btnShowMap = document.getElementById('btn-show-map');
        elements.btnRefresh = document.getElementById('btn-refresh');
        elements.connectionStatus = document.getElementById('connection-status');
        elements.offlineBanner = document.getElementById('offline-banner');
        elements.outOfZone = document.getElementById('out-of-zone');
    }
    
    /**
     * Configure les événements
     */
    function configurerEvenements() {
        // Navigation par onglets
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                const view = tab.dataset.view;
                changerVue(view);
            });
        });
        
        // Boutons de la carte de position
        elements.btnShare?.addEventListener('click', ShareModule.ouvrirPartage);
        elements.btnShowMap?.addEventListener('click', () => changerVue('carte'));
        elements.btnRefresh?.addEventListener('click', rafraichirPosition);
        
        // Boutons d'accès rapide aux catégories
        document.querySelectorAll('.quick-place-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const categorie = btn.dataset.category;
                changerVue('lieux');
                PlacesModule.filtrerParCategorie(categorie);
            });
        });
        
        // Réessayer localisation (hors zone)
        document.getElementById('btn-retry-location')?.addEventListener('click', rafraichirPosition);
    }
    
    /**
     * Configure la gestion de la connectivité
     */
    function configurerConnectivite() {
        window.addEventListener('online', () => {
            state.isOnline = true;
            mettreAJourStatutConnexion();
        });
        
        window.addEventListener('offline', () => {
            state.isOnline = false;
            mettreAJourStatutConnexion();
        });
        
        mettreAJourStatutConnexion();
    }
    
    /**
     * Met à jour l'affichage du statut de connexion
     */
    function mettreAJourStatutConnexion() {
        if (state.isOnline) {
            elements.connectionStatus?.classList.remove('offline');
            elements.connectionStatus?.classList.add('online');
            elements.offlineBanner?.classList.add('hidden');
        } else {
            elements.connectionStatus?.classList.remove('online');
            elements.connectionStatus?.classList.add('offline');
            elements.offlineBanner?.classList.remove('hidden');
        }
    }
    
    /**
     * Enregistre le Service Worker
     */
    async function enregistrerServiceWorker() {
        if ('serviceWorker' in navigator) {
            try {
                const registration = await navigator.serviceWorker.register('/sw.js');
                console.log('✅ Service Worker enregistré:', registration.scope);
            } catch (error) {
                console.error('❌ Erreur Service Worker:', error);
            }
        }
    }
    
    /**
     * Obtient la position initiale
     */
    async function obtenirPositionInitiale() {
        try {
            afficherChargementPosition();
            
            const position = await GeoModule.obtenirPosition();
            state.position = position;
            
            const adresse = GeoModule.genererAdresseHumaine(position.lat, position.lng);
            state.adresse = adresse;
            
            if (adresse.dansCamayenne) {
                afficherPosition(position, adresse);
                elements.outOfZone?.classList.add('hidden');
            } else {
                afficherHorsZone();
            }
            
            // Démarrer la surveillance de position
            GeoModule.surveillerPosition(onPositionMiseAJour);
            
        } catch (error) {
            console.error('Erreur de géolocalisation:', error);
            afficherErreurPosition(error);
        }
    }
    
    /**
     * Callback de mise à jour de position
     */
    function onPositionMiseAJour(position) {
        state.position = position;
        
        const adresse = GeoModule.genererAdresseHumaine(position.lat, position.lng);
        state.adresse = adresse;
        
        if (adresse.dansCamayenne) {
            afficherPosition(position, adresse);
            elements.outOfZone?.classList.add('hidden');
            
            // Mettre à jour la carte si visible
            if (state.currentView === 'carte') {
                MapModule.mettreAJourPosition(position.lat, position.lng);
            }
            
            // Mettre à jour les distances des lieux
            PlacesModule.mettreAJourDistances();
        } else {
            afficherHorsZone();
        }
    }
    
    /**
     * Rafraîchit la position
     */
    async function rafraichirPosition() {
        elements.btnRefresh.disabled = true;
        elements.btnRefresh.innerHTML = '<span class="btn-icon">⏳</span> Recherche...';
        
        try {
            await obtenirPositionInitiale();
        } finally {
            elements.btnRefresh.disabled = false;
            elements.btnRefresh.innerHTML = '<span class="btn-icon">🔄</span> Actualiser ma position';
        }
    }
    
    /**
     * Affiche l'état de chargement de la position
     */
    function afficherChargementPosition() {
        if (elements.positionStatus) {
            elements.positionStatus.innerHTML = `
                <div class="loader" style="margin: 0 auto 16px;"></div>
                <p class="position-loading">Recherche de ta position...</p>
            `;
            elements.positionStatus.classList.remove('hidden');
        }
        elements.positionAddress?.classList.add('hidden');
        
        // Désactiver les boutons
        if (elements.btnShare) elements.btnShare.disabled = true;
        if (elements.btnShowMap) elements.btnShowMap.disabled = true;
    }
    
    /**
     * Affiche la position et l'adresse humaine
     */
    function afficherPosition(position, adresse) {
        elements.positionStatus?.classList.add('hidden');
        elements.positionAddress?.classList.remove('hidden');
        
        if (elements.addressText) {
            elements.addressText.textContent = adresse.message;
        }
        
        if (elements.addressCoords) {
            const precision = position.fromCache ? ' (en cache)' : '';
            elements.addressCoords.textContent = 
                `${position.lat.toFixed(5)}, ${position.lng.toFixed(5)}${precision}`;
        }
        
        // Activer les boutons
        if (elements.btnShare) elements.btnShare.disabled = false;
        if (elements.btnShowMap) elements.btnShowMap.disabled = false;
    }
    
    /**
     * Affiche l'écran hors zone
     */
    function afficherHorsZone() {
        elements.outOfZone?.classList.remove('hidden');
    }
    
    /**
     * Affiche une erreur de position
     */
    function afficherErreurPosition(error) {
        let message = 'Impossible d\'obtenir ta position';
        
        switch (error.code) {
            case 1: // PERMISSION_DENIED
                message = 'Autorisation refusée. Active la géolocalisation.';
                break;
            case 2: // POSITION_UNAVAILABLE
                message = 'Position indisponible. Vérifie ton GPS.';
                break;
            case 3: // TIMEOUT
                message = 'Délai dépassé. Réessaie.';
                break;
        }
        
        if (elements.positionStatus) {
            elements.positionStatus.innerHTML = `
                <p style="color: var(--danger);">❌ ${message}</p>
            `;
        }
    }
    
    /**
     * Change la vue active
     */
    function changerVue(view) {
        state.currentView = view;
        
        // Mettre à jour les onglets
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.view === view);
        });
        
        // Mettre à jour les vues
        document.querySelectorAll('.view').forEach(v => {
            v.classList.toggle('active', v.id === `view-${view}`);
        });
        
        // Actions spécifiques par vue
        if (view === 'carte') {
            // Initialiser la carte si pas encore fait
            if (!MapModule.getMap()) {
                MapModule.initialiser('map');
            }
            MapModule.invaliderTaille();
            
            // Afficher la position si disponible
            if (state.position) {
                MapModule.mettreAJourPosition(state.position.lat, state.position.lng);
                MapModule.centrerSurUtilisateur();
            }
        }
        
        if (view === 'alertes') {
            AlertsModule.afficherAlertes();
        }
    }
    
    /**
     * Masque le splash screen
     */
    function masquerSplashScreen() {
        state.isLoading = false;
        
        setTimeout(() => {
            elements.splashScreen?.classList.add('fade-out');
            elements.app?.classList.remove('hidden');
            
            setTimeout(() => {
                elements.splashScreen?.classList.add('hidden');
            }, 350);
        }, 500);
    }
    
    // Lancer l'application au chargement
    document.addEventListener('DOMContentLoaded', initialiser);
    
    // API publique (pour debug)
    return {
        getState: () => ({ ...state }),
        changerVue,
        rafraichirPosition
    };
})();