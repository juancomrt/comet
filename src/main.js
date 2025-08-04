const CACHE_NAME = 'comet-cache-v1'
const urlsToCache = [
  '/',
  '/index.html',
  '/favicon.ico',
  '/manifest.webmanifest',
  '/src/assets/avatar/idle.png',
  // Agrega más recursos si es necesario
]

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(urlsToCache)
    })
  )
})

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request)
    })
  )
})

self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME]
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(name => {
          if (!cacheWhitelist.includes(name)) {
            return caches.delete(name)
          }
        })
      )
    })
  )
})