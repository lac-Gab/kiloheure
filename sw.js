// KiloHeure — service worker, canal stable (généré par scripts/construire-mobile.ps1, ne pas modifier à la main)
// Version 2.19.2 : changer de version renouvelle toute la copie hors ligne.
// Préfixe « kiloheure- » : chaque canal n'efface que ses propres copies.
const CACHE = 'kiloheure-2.19.2';
const FICHIERS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable.png',
  './apple-touch-icon.png',
  './vendor/fra.traineddata.gz',
  './vendor/jspdf.umd.min.js',
  './vendor/pdf.min.js',
  './vendor/pdf.worker.min.js',
  './vendor/tesseract-core-simd-lstm.wasm.js',
  './vendor/tesseract-LICENSE.md',
  './vendor/tesseract-worker.min.js',
  './vendor/tesseract.min.js',
  './vendor/tom-select.complete.min.js',
  './vendor/tom-select.min.css',
  './vendor/xlsx.full.min.js'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('kiloheure-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Réseau d'abord (toujours la dernière version quand il y a Internet),
// copie hors ligne en secours (chantier sans réseau).
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); }
    return r;
  }).catch(() => caches.match(e.request).then(hit => hit || caches.match('./index.html'))));
});