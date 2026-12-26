// Adds the two headers that let the game use threads on a plain web host. Nothing is stored; the browser's own cache does that.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('Dropkick')).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
	if (e.request.cache === 'only-if-cached' && e.request.mode !== 'same-origin') return;
	if (!e.request.url.startsWith(self.registration.scope)) return;
	e.respondWith(fetch(e.request).then((r) => {
		if (r.status === 0) return r;
		const h = new Headers(r.headers);
		h.set('Cross-Origin-Embedder-Policy', 'require-corp'); h.set('Cross-Origin-Opener-Policy', 'same-origin'); h.set('Cross-Origin-Resource-Policy', 'cross-origin');
		return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h });
	}));
});
