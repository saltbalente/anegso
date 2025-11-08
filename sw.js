// Service Worker for ANEGSO website
// This service worker enables offline functionality and improves performance

const CACHE_NAME = 'anegso-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/quienes-somos.html',
  '/mision-vision-valores.html',
  '/proyectos.html',
  '/css/style.css',
  '/css/non-critical.css',
  '/js/main.js',
  'https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&display=swap',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css'
];

// Install event - cache resources
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch event - serve cached content when offline
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Cache hit - return response
        if (response) {
          return response;
        }

        // Clone the request
        const fetchRequest = event.request.clone();

        return fetch(fetchRequest).then(response => {
          // Check if valid response
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }

          // Clone the response
          const responseToCache = response.clone();

          caches.open(CACHE_NAME)
            .then(cache => {
              // Don't cache external resources that might change frequently
              if (event.request.url.startsWith(self.location.origin)) {
                cache.put(event.request, responseToCache);
              }
            });

          return response;
        });
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Background sync for form submissions when offline
self.addEventListener('sync', event => {
  if (event.tag === 'background-sync-forms') {
    event.waitUntil(syncForms());
  }
});

// Function to sync forms when back online
function syncForms() {
  // Get all stored form submissions from IndexedDB
  return getStoredFormSubmissions().then(formSubmissions => {
    return Promise.all(
      formSubmissions.map(submission => {
        // Try to submit the form
        return fetch(submission.url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(submission.data)
        }).then(response => {
          if (response.ok) {
            // If successful, remove from IndexedDB
            return removeFormSubmission(submission.id);
          }
          return Promise.reject('Form submission failed');
        });
      })
    );
  });
}

// IndexedDB functions for offline form storage
function getStoredFormSubmissions() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('anegso-forms', 1);
    
    request.onerror = () => reject(request.error);
    
    request.onsuccess = () => {
      const db = request.result;
      const transaction = db.transaction(['submissions'], 'readonly');
      const store = transaction.objectStore('submissions');
      const getAllRequest = store.getAll();
      
      getAllRequest.onerror = () => reject(getAllRequest.error);
      getAllRequest.onsuccess = () => resolve(getAllRequest.result);
    };
    
    request.onupgradeneeded = () => {
      const db = request.result;
      db.createObjectStore('submissions', { keyPath: 'id', autoIncrement: true });
    };
  });
}

function removeFormSubmission(id) {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('anegso-forms', 1);
    
    request.onerror = () => reject(request.error);
    
    request.onsuccess = () => {
      const db = request.result;
      const transaction = db.transaction(['submissions'], 'readwrite');
      const store = transaction.objectStore('submissions');
      const deleteRequest = store.delete(id);
      
      deleteRequest.onerror = () => reject(deleteRequest.error);
      deleteRequest.onsuccess = () => resolve();
    };
  });
}

// Push notification handler
self.addEventListener('push', event => {
  const options = {
    body: event.data ? event.data.text() : 'Nueva actualización de ANEGSO',
    icon: '/images/icons/icon-192x192.png',
    badge: '/images/icons/badge-72x72.png',
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1
    },
    actions: [
      {
        action: 'explore',
        title: 'Ver más',
        icon: '/images/icons/checkmark.png'
      },
      {
        action: 'close',
        title: 'Cerrar',
        icon: '/images/icons/xmark.png'
      }
    ]
  };

  event.waitUntil(
    self.registration.showNotification('ANEGSO', options)
  );
});

// Notification click handler
self.addEventListener('notificationclick', event => {
  event.notification.close();
  
  if (event.action === 'explore') {
    // Open the app to relevant content
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});