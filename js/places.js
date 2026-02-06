/**
 * MODULE LIEUX
 * Gestion des lieux essentiels de Camayenne
 */

const PlacesModule = (function() {
    'use strict';
    
    let currentFilter = 'all';
    let placesListElement = null;
    
    /**
     * Initialise le module
     */
    function initialiser() {
        placesListElement = document.getElementById('places-list');
        configurerFiltres();
        afficherLieux();
    }
    
    /**
     * Configure les boutons de filtre
     */
    function configurerFiltres() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Mettre à jour le bouton actif
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Appliquer le filtre
                currentFilter = btn.dataset.filter;
                afficherLieux();
            });
        });
    }
    
    /**
     * Récupère tous les lieux avec distances
     */
    function getLieuxAvecDistances() {
        const position = GeoModule.getDernierePosition();
        const lieux = [];
        
        // Parcourir toutes les catégories
        Object.entries(CAMAYENNE_DATA.lieux).forEach(([categorie, lieuxCategorie]) => {
            lieuxCategorie.forEach(lieu => {
                let distance = null;
                
                if (position) {
                    distance = GeoModule.calculerDistance(
                        position.lat, position.lng,
                        lieu.coords.lat, lieu.coords.lng
                    );
                }
                
                lieux.push({
                    ...lieu,
                    categorie: categorie,
                    distance: distance
                });
            });
        });
        
        // Trier par distance si position disponible
        if (position) {
            lieux.sort((a, b) => (a.distance || Infinity) - (b.distance || Infinity));
        }
        
        return lieux;
    }
    
    /**
     * Formate la distance pour l'affichage
     */
    function formaterDistance(metres) {
        if (metres === null) return 'Distance inconnue';
        if (metres < 1000) return `${metres} m`;
        return `${(metres / 1000).toFixed(1)} km`;
    }
    
    /**
     * Affiche les lieux dans la liste
     */
    function afficherLieux() {
        if (!placesListElement) return;
        
        const lieux = getLieuxAvecDistances();
        
        // Filtrer si nécessaire
        const lieuxFiltres = currentFilter === 'all' 
            ? lieux 
            : lieux.filter(l => l.categorie === currentFilter);
        
        // Générer le HTML
        placesListElement.innerHTML = lieuxFiltres.map(lieu => `
            <div class="place-card" data-category="${lieu.categorie}" data-id="${lieu.id}">
                <div class="place-card-icon">
                    ${lieu.icon}
                </div>
                <div class="place-card-info">
                    <div class="place-card-name">${lieu.nom}</div>
                    <div class="place-card-distance">
                        ${formaterDistance(lieu.distance)}
                    </div>
                </div>
                <button class="place-card-action" data-lieu='${JSON.stringify(lieu)}'>
                    S'y rendre
                </button>
            </div>
        `).join('');
        
        // Ajouter les événements
        placesListElement.querySelectorAll('.place-card-action').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const lieu = JSON.parse(btn.dataset.lieu);
                naviguerVersLieu(lieu);
            });
        });
    }
    
    /**
     * Navigate vers un lieu (ouvre dans Google Maps ou autre)
     */
    function naviguerVersLieu(lieu) {
        const position = GeoModule.getDernierePosition();
        
        let url;
        if (position) {
            // Avec la position de départ
            url = `https://www.google.com/maps/dir/${position.lat},${position.lng}/${lieu.coords.lat},${lieu.coords.lng}`;
        } else {
            // Juste le lieu de destination
            url = `https://www.google.com/maps/search/?api=1&query=${lieu.coords.lat},${lieu.coords.lng}`;
        }
        
        // Ouvrir dans un nouvel onglet
        window.open(url, '_blank');
    }
    
    /**
     * Met à jour les distances affichées
     */
    function mettreAJourDistances() {
        if (currentFilter !== 'all' || !placesListElement) {
            afficherLieux();
        } else {
            const position = GeoModule.getDernierePosition();
            if (!position) return;
            
            // Mettre à jour chaque carte de lieu
            placesListElement.querySelectorAll('.place-card').forEach(card => {
                const lieuData = card.querySelector('.place-card-action').dataset.lieu;
                const lieu = JSON.parse(lieuData);
                
                const distance = GeoModule.calculerDistance(
                    position.lat, position.lng,
                    lieu.coords.lat, lieu.coords.lng
                );
                
                const distanceEl = card.querySelector('.place-card-distance');
                if (distanceEl) {
                    distanceEl.textContent = formaterDistance(distance);
                }
            });
        }
    }
    
    /**
     * Filtre par catégorie (appelé depuis l'extérieur)
     */
    function filtrerParCategorie(categorie) {
        currentFilter = categorie;
        
        // Mettre à jour les boutons de filtre
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === categorie);
        });
        
        afficherLieux();
    }
    
    // API publique
    return {
        initialiser,
        afficherLieux,
        mettreAJourDistances,
        filtrerParCategorie,
        naviguerVersLieu
    };
})();