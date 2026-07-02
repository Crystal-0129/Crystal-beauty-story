// Service Worker para Crystal Beauty Story PWA
// Versión 1.0

const CACHE_NAME = 'crystal-beauty-v1';
const urlsToCache = [
    '/',
    '/index.html',
    '/style.css',
    '/app.js',
    '/manifest.json'
];

// Instalación del Service Worker
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            console.log('Cache abierto');
            return cache.addAll(urlsToCache);
        }).catch(error => {
            console.log('Error al abrir cache:', error);
        })
    );
    self.skipWaiting();
});

// Activación del Service Worker
self.addEventListener('activate', event => {
    console.log('Service Worker activado');
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Borrando cache antiguo:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
    self.clients.claim();
});

// Estrategia: Network First, Fall back to Cache
self.addEventListener('fetch', event => {
    // Si no es una solicitud GET, no hacer nada
    if (event.request.method !== 'GET') {
        return;
    }

    event.respondWith(
        // Intentar obtener de la red primero
        fetch(event.request)
            .then(response => {
                // Si la respuesta es válida, guardarla en cache
                if (!response || response.status !== 200 || response.type === 'error') {
                    return response;
                }

                // Clonar la respuesta
                const responseToCache = response.clone();

                caches.open(CACHE_NAME).then(cache => {
                    cache.put(event.request, responseToCache);
                });

                return response;
            })
            .catch(() => {
                // Si la red falla, intentar obtener del cache
                return caches.match(event.request).then(response => {
                    if (response) {
                        return response;
                    }

                    // Si no está en cache, retornar una página offline
                    if (event.request.destination === 'document') {
                        return caches.match('/index.html');
                    }

                    // Retornar un error genérico para otros recursos
                    return new Response(
                        'Recurso no disponible offline',
                        {
                            status: 503,
                            statusText: 'Service Unavailable',
                            headers: new Headers({
                                'Content-Type': 'text/plain'
                            })
                        }
                    );
                });
            })
    );
});

// Manejo de mensajes desde la aplicación
self.addEventListener('message', event => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
    
    if (event.data && event.data.type === 'CLEAR_CACHE') {
        caches.delete(CACHE_NAME).then(() => {
            console.log('Cache limpiado');
        });
    }
});

// Sincronización en segundo plano (futura funcionalidad)
self.addEventListener('sync', event => {
    if (event.tag === 'sync-cart') {
        event.waitUntil(
            // TODO: Sincronizar carrito con servidor
            Promise.resolve()
        );
    }
    
    if (event.tag === 'sync-orders') {
        event.waitUntil(
            // TODO: Sincronizar pedidos con servidor
            Promise.resolve()
        );
    }
});

// Notificaciones push (futura funcionalidad)
self.addEventListener('push', event => {
    // TODO: Manejar notificaciones push
    console.log('Push notification recibido');
});

self.addEventListener('notificationclick', event => {
    // TODO: Manejar clicks en notificaciones
    console.log('Notificación clickeada');
});
