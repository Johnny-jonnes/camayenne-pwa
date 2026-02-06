/**
 * MODULE GÉOLOCALISATION
 * Gestion GPS et génération d'adresses humaines
 */

const GeoModule = (function() {
    'use strict';
    
    // Configuration
    const CONFIG = {
        timeout: 10000,
        maxAge: 60000,
        enableHighAccuracy: true
    };
    
    // État
    let currentPosition = null;
    let watchId = null;
    
    /**
     * Calcule la distance entre deux points (formule Haversine)
     */
    function calculerDistance(lat1, lon1, lat2, lon2) {
        const R = 6371000; // Rayon de la Terre en mètres
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a = 
            Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
            Math.sin(dLon/2) * Math.sin(dLon/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return Math.round(R * c);
    }
    
    /**
     * Vérifie si un point est dans le polygone Camayenne
     */
    function estDansCamayenne(lat, lng) {
        const bounds = CAMAYENNE_DATA.bounds;
        const polygon = bounds.coordinates;
        
        // Algorithme ray-casting
        let inside = false;
        for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
            const xi = polygon[i][1], yi = polygon[i][0];
            const xj = polygon[j][1], yj = polygon[j][0];
            
            if (((yi > lng) !== (yj > lng)) &&
                (lat < (xj - xi) * (lng - yi) / (yj - yi) + xi)) {
                inside = !inside;
            }
        }
        return inside;
    }
    
    /**
     * Détermine la direction cardinale
     */
    function determinerDirection(lat1, lon1, lat2, lon2) {
        const dLat = lat2 - lat1;
        const dLon = lon2 - lon1;
        
        const angle = Math.atan2(dLon, dLat) * 180 / Math.PI;
        
        if (angle >= -22.5 && angle < 22.5) return 'nord';
        if (angle >= 22.5 && angle < 67.5) return 'nord-est';
        if (angle >= 67.5 && angle < 112.5) return 'est';
        if (angle >= 112.5 && angle < 157.5) return 'sud-est';
        if (angle >= 157.5 || angle < -157.5) return 'sud';
        if (angle >= -157.5 && angle < -112.5) return 'sud-ouest';
        if (angle >= -112.5 && angle < -67.5) return 'ouest';
        return 'nord-ouest';
    }
    
    /**
     * Arrondit la distance de manière naturelle
     */
    function arrondirDistance(metres) {
        if (metres < 50) return Math.round(metres / 10) * 10;
        if (metres < 100) return Math.round(metres / 25) * 25;
        if (metres < 500) return Math.round(metres / 50) * 50;
        return Math.round(metres / 100) * 100;
    }
    
    /**
     * Trouve le repère le plus proche
     */
    function trouverRepereProche(lat, lng) {
        let repereProche = null;
        let distanceMin = Infinity;
        
        for (const repere of CAMAYENNE_DATA.reperes) {
            const distance = calculerDistance(
                lat, lng,
                repere.coords.lat, repere.coords.lng
            );
            if (distance < distanceMin) {
                distanceMin = distance;
                repereProche = repere;
            }
        }
        
        return {
            repere: repereProche,
            distance: distanceMin
        };
    }
    
    /**
     * Génère l'adresse humaine
     */
    function genererAdresseHumaine(lat, lng) {
        // Vérifier si dans Camayenne
        if (!estDansCamayenne(lat, lng)) {
            return {
                valide: false,
                dansCamayenne: false,
                message: "Tu n'es pas dans le quartier Camayenne",
                coords: { lat, lng }
            };
        }
        
        // Trouver le repère le plus proche
        const { repere, distance } = trouverRepereProche(lat, lng);
        
        if (!repere) {
            return {
                valide: true,
                dansCamayenne: true,
                message: "Tu es à Camayenne",
                coords: { lat, lng }
            };
        }
        
        // Déterminer la direction
        const direction = determinerDirection(
            repere.coords.lat, repere.coords.lng,
            lat, lng
        );
        
        // Arrondir la distance
        const distanceArrondie = arrondirDistance(distance);
        
        // Construire la description
        let description;
        if (distance < 30) {
            description = repere.descriptions.proche || `juste à côté de ${repere.nom}`;
        } else if (distance < 100) {
            const directionTexte = repere.descriptions[direction] || 
                `${direction === 'proche' ? 'près' : 'vers le ' + direction} de ${repere.nom}`;
            description = directionTexte;
        } else {
            const directionSimple = ['nord', 'sud', 'est', 'ouest'].includes(direction) ? 
                direction : direction.replace('-', ' ');
            description = `à environ ${distanceArrondie} mètres au ${directionSimple} de ${repere.nom}`;
        }
        
        return {
            valide: true,
            dansCamayenne: true,
            message: `Tu es à Camayenne, ${description}`,
            messageComplet: `Tu es à Camayenne (Dixinn, Conakry), ${description}`,
            repere: repere,
            distance: distanceArrondie,
            direction: direction,
            coords: { lat, lng }
        };
    }
    
    /**
     * Obtient la position actuelle
     */
    function obtenirPosition() {
        return new Promise((resolve, reject) => {
            if (!navigator.geolocation) {
                reject(new Error('Géolocalisation non supportée'));
                return;
            }
            
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    currentPosition = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                        accuracy: position.coords.accuracy,
                        timestamp: position.timestamp
                    };
                    
                    // Sauvegarder en localStorage
                    localStorage.setItem('lastPosition', JSON.stringify(currentPosition));
                    
                    resolve(currentPosition);
                },
                (error) => {
                    // Essayer de récupérer la dernière position connue
                    const lastPos = localStorage.getItem('lastPosition');
                    if (lastPos) {
                        currentPosition = JSON.parse(lastPos);
                        currentPosition.fromCache = true;
                        resolve(currentPosition);
                    } else {
                        reject(error);
                    }
                },
                CONFIG
            );
        });
    }
    
    /**
     * Surveille la position en continu
     */
    function surveillerPosition(callback) {
        if (!navigator.geolocation) return;
        
        watchId = navigator.geolocation.watchPosition(
            (position) => {
                currentPosition = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude,
                    accuracy: position.coords.accuracy,
                    timestamp: position.timestamp
                };
                localStorage.setItem('lastPosition', JSON.stringify(currentPosition));
                callback(currentPosition);
            },
            (error) => {
                console.warn('Erreur de surveillance GPS:', error);
            },
            CONFIG
        );
    }
    
    /**
     * Arrête la surveillance
     */
    function arreterSurveillance() {
        if (watchId !== null) {
            navigator.geolocation.clearWatch(watchId);
            watchId = null;
        }
    }
    
    /**
     * Récupère la dernière position connue
     */
    function getDernierePosition() {
        if (currentPosition) return currentPosition;
        
        const cached = localStorage.getItem('lastPosition');
        if (cached) {
            return JSON.parse(cached);
        }
        return null;
    }
    
    // API publique
    return {
        obtenirPosition,
        surveillerPosition,
        arreterSurveillance,
        genererAdresseHumaine,
        estDansCamayenne,
        calculerDistance,
        getDernierePosition,
        trouverRepereProche
    };
})();