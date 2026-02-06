/**
 * MODULE CARTE
 * Gestion de la carte Leaflet pour Camayenne
 */

const MapModule = (function() {
    'use strict';
    
    let map = null;
    let userMarker = null;
    let repereMarkers = [];
    let camayennePolygon = null;
    let isInitialized = false;
    
    // Style du polygone Camayenne
    const POLYGON_STYLE = {
        color: '#e94560',
        weight: 2,
        opacity: 0.8,
        fillColor: '#e94560',
        fillOpacity: 0.1,
        dashArray: '5, 5'
    };
    
    /**
     * Crée une icône personnalisée pour l'utilisateur
     */
    function createUserIcon() {
        return L.divIcon({
            className: 'user-marker-wrapper',
            html: `
                <div style="
                    width: 20px;
                    height: 20px;
                    background: #e94560;
                    border: 3px solid white;
                    border-radius: 50%;
                    box-shadow: 0 2px 8px rgba(233, 69, 96, 0.5);
                ">
                    <div style="
                        position: absolute;
                        top: 50%;
                        left: 50%;
                        width: 40px;
                        height: 40px;
                        background: rgba(233, 69, 96, 0.2);
                        border-radius: 50%;
                        transform: translate(-50%, -50%);
                        animation: pulse-ring 1.5s ease-out infinite;
                    "></div>
                </div>
            `,
            iconSize: [20, 20],
            iconAnchor: [10, 10]
        });
    }
    
    /**
     * Crée une icône pour un repère
     */
    function createRepereIcon(repere) {
        return L.divIcon({
            className: 'repere-marker-wrapper',
            html: `
                <div style="
                    background: #16213e;
                    border: 2px solid #60a5fa;
                    border-radius: 8px;
                    padding: 4px 8px;
                    font-size: 12px;
                    white-space: nowrap;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.3);
                    display: flex;
                    align-items: center;
                    gap: 4px;
                ">
                    <span>${repere.icon}</span>
                    <span style="color: white; font-weight: 500;">${repere.nom}</span>
                </div>
            `,
            iconSize: [120, 30],
            iconAnchor: [60, 15]
        });
    }
    
    /**
     * Initialise la carte
     */
    function initialiser(containerId) {
        if (isInitialized) return;
        
        const bounds = CAMAYENNE_DATA.bounds;
        
        // Créer la carte
        map = L.map(containerId, {
            center: [bounds.center.lat, bounds.center.lng],
            zoom: bounds.zoom.default,
            minZoom: bounds.zoom.min,
            maxZoom: bounds.zoom.max,
            zoomControl: true,
            attributionControl: true
        });
        
        // Limiter la vue à Camayenne
        const southWest = L.latLng(bounds.coordinates[0][1], bounds.coordinates[0][0]);
        const northEast = L.latLng(bounds.coordinates[2][1], bounds.coordinates[2][0]);
        const mapBounds = L.latLngBounds(southWest, northEast);
        map.setMaxBounds(mapBounds.pad(0.1));
        
        // Ajouter les tuiles OpenStreetMap
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap',
            maxZoom: 18
        }).addTo(map);
        
        // Dessiner le polygone Camayenne
        const polygonCoords = bounds.coordinates.map(coord => [coord[1], coord[0]]);
        camayennePolygon = L.polygon(polygonCoords, POLYGON_STYLE).addTo(map);
        
        // Ajouter les repères
        afficherReperes();
        
        isInitialized = true;
        
        // Ajouter le CSS pour l'animation
        addPulseAnimation();
    }
    
    /**
     * Ajoute l'animation CSS pour le marqueur utilisateur
     */
    function addPulseAnimation() {
        if (document.getElementById('map-animations')) return;
        
        const style = document.createElement('style');
        style.id = 'map-animations';
        style.textContent = `
            @keyframes pulse-ring {
                0% {
                    transform: translate(-50%, -50%) scale(0.5);
                    opacity: 1;
                }
                100% {
                    transform: translate(-50%, -50%) scale(2);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    /**
     * Affiche les repères sur la carte
     */
    function afficherReperes() {
        // Supprimer les marqueurs existants
        repereMarkers.forEach(marker => map.removeLayer(marker));
        repereMarkers = [];
        
        // Ajouter chaque repère
        CAMAYENNE_DATA.reperes.forEach(repere => {
            const marker = L.marker(
                [repere.coords.lat, repere.coords.lng],
                { icon: createRepereIcon(repere) }
            ).addTo(map);
            
            marker.bindPopup(`
                <div style="text-align: center; padding: 8px;">
                    <strong>${repere.icon} ${repere.nom}</strong>
                </div>
            `);
            
            repereMarkers.push(marker);
        });
    }
    
    /**
     * Met à jour la position de l'utilisateur sur la carte
     */
    function mettreAJourPosition(lat, lng) {
        if (!map) return;
        
        if (userMarker) {
            userMarker.setLatLng([lat, lng]);
        } else {
            userMarker = L.marker([lat, lng], {
                icon: createUserIcon(),
                zIndexOffset: 1000
            }).addTo(map);
            
            userMarker.bindPopup(`
                <div style="text-align: center; padding: 8px;">
                    <strong>📍 Ta position</strong>
                </div>
            `);
        }
    }
    
    /**
     * Centre la carte sur une position
     */
    function centrerSur(lat, lng, zoom = null) {
        if (!map) return;
        
        if (zoom) {
            map.setView([lat, lng], zoom);
        } else {
            map.setView([lat, lng]);
        }
    }
    
    /**
     * Centre la carte sur l'utilisateur
     */
    function centrerSurUtilisateur() {
        const pos = GeoModule.getDernierePosition();
        if (pos && map) {
            centrerSur(pos.lat, pos.lng, 17);
        }
    }
    
    /**
     * Affiche un lieu spécifique
     */
    function afficherLieu(lieu) {
        if (!map) return;
        
        centrerSur(lieu.coords.lat, lieu.coords.lng, 17);
        
        // Créer un marqueur temporaire
        const marker = L.marker([lieu.coords.lat, lieu.coords.lng], {
            icon: L.divIcon({
                className: 'lieu-marker',
                html: `
                    <div style="
                        background: #e94560;
                        border: 2px solid white;
                        border-radius: 8px;
                        padding: 6px 10px;
                        font-size: 14px;
                        white-space: nowrap;
                        box-shadow: 0 4px 12px rgba(233, 69, 96, 0.4);
                    ">
                        <span>${lieu.icon} ${lieu.nom}</span>
                    </div>
                `,
                iconSize: [150, 35],
                iconAnchor: [75, 17]
            })
        }).addTo(map);
        
        marker.openPopup();
        
        // Supprimer après 5 secondes
        setTimeout(() => {
            map.removeLayer(marker);
        }, 5000);
    }
    
    /**
     * Invalide la taille de la carte (utile après changement de vue)
     */
    function invaliderTaille() {
        if (map) {
            setTimeout(() => {
                map.invalidateSize();
            }, 100);
        }
    }
    
    /**
     * Retourne l'instance de la carte
     */
    function getMap() {
        return map;
    }
    
    // API publique
    return {
        initialiser,
        mettreAJourPosition,
        centrerSur,
        centrerSurUtilisateur,
        afficherLieu,
        invaliderTaille,
        getMap
    };
})();