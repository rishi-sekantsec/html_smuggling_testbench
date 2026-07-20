// Service Worker for File Download Prototype
// This service worker intercepts requests to serve generated file content

let currentPayload = null;
let currentFilename = 'download.bin';
let currentMimeType = 'application/octet-stream';

self.addEventListener('install', event => {
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(clients.claim());
});

self.addEventListener('message', event => {
  if (event.data.type === 'SET_PAYLOAD') {
    currentPayload = event.data.payload;
    currentFilename = event.data.filename || 'download.bin';
    currentMimeType = event.data.mimeType || 'application/octet-stream';
  }
});

self.addEventListener('fetch', event => {
  if (event.request.url.includes('/download-file') && currentPayload) {
    const response = new Response(currentPayload, {
      headers: {
        'Content-Type': currentMimeType,
        'Content-Disposition': `attachment; filename="${currentFilename}"`,
        'Cache-Control': 'no-cache'
      }
    });
    event.respondWith(response);
  }
});