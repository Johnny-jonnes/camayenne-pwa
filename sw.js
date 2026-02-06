/**
 * SERVICE WORKER - PWA CAMAYENNE
 * Gestion du cache pour fonctionnement hors ligne
 */

const CACHE_NAME = 'camayenne-v1';
const TILE_CACHE_NAME = 'camayenne-tiles-v1';

// Ressources à mettre en cache immédiatement
const STATIC_ASSETS = [
    '/',
    '/index.html',
    '/manifest.json',
    '/css/style.css',
    '/js/data.js',
    '/js/geo.js',
    '/js/map.js',
    '/js/places.js',
    '/js/alerts.js',
    '/js/share.js',
    '/js/app.js'
];

// Installation du Service Worker
self.addEventListener('install', (event) => {
    console.log('[SW] Installation...');
    
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('[SW] Mise en cache des ressources statiques');
                return cache.addAll(STATIC_ASSETS);
            })
            .then(() => self.skipWaiting())
    );
});

// Activation - nettoyage des anciens caches
self.addEventListener('activate', (event) => {
    console.log('[SW] Activation...');
    
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames
                    .filter((name) => name !== CACHE_NAME && name !== TILE_CACHE_NAME)
                    .map((name) => caches.delete(name))
            );
        }).then(() => self.clients.claim())
    );
});

// Interception des requêtes
self.addEventListener('fetch', (event) => {
    const url = new URL(event.request.url);
    
    // Tuiles OpenStreetMap - Cache first, puis réseau
    if (url.hostname.includes('tile.openstreetmap.org')) {
        event.respondWith(
            caches.open(TILE_CACHE_NAME).then((cache) => {
                return cache.match(event.request).then((cachedResponse) => {
                    if (cachedResponse) {
                        // Retourner du cache, mettre à jour en arrière-plan
                        fetchAndCache(event.request, cache);
                        return cachedResponse;
                    }
                    
                    // Pas en cache, récupérer et mettre en cache
                    return fetchAndCache(event.request, cache);
                });
            })
        );
        return;
    }
    
    // Autres ressources - Network first, puis cache
    event.respondWith(
        fetch(event.request)
            .then((response) => {
                // Cloner la réponse car elle ne peut être lue qu'une fois
                const responseToCache = response.clone();
                
                // Mettre en cache les requêtes GET réussies
                if (event.request.method === 'GET' && response.status === 200) {
                    caches.open(CACHE_NAME).then((cache) => {
                        cache.put(event.request, responseToCache);
                    });
                }
                
                return response;
            })
            .catch(() => {
                // Réseau indisponible, essayer le cache
                return caches.match(event.request).then((cachedResponse) => {
                    if (cachedResponse) {
                        return cachedResponse;
                    }
                    
                    // Page hors ligne pour les navigations
                    if (event.request.mode === 'navigate') {
                        return caches.match('/');
                    }
                    
                    return new Response('Offline', { status: 503 });
                });
            })
    );
});

/**
 * Récupère et met en cache une ressource
 */
function fetchAndCache(request, cache) {
    return fetch(request)
        .then((response) => {
            if (response.status === 200) {
                cache.put(request, response.clone());
            }
            return response;
        })
        .catch(() => {
            // Retourner une tuile vide en cas d'erreur
            return new Response('', { status: 503 });
        });
}

// Message pour forcer la mise à jour
self.addEventListener('message', (event) => {
    if (event.data === 'skipWaiting') {
        self.skipWaiting();
    }
});