// Generated for this exact static build. No player data is cached here.
const ROOT = self.registration.scope;
const PREFIX = 'fullmoon-static:' + ROOT + ':';
const CACHE = PREFIX + "94aa9d162c6a";
const URLS = ["./","artboard.html","assets/avatars/avatar-01.svg","assets/avatars/avatar-02.svg","assets/avatars/avatar-03.svg","assets/avatars/avatar-04.svg","assets/avatars/avatar-05.svg","assets/avatars/avatar-06.svg","assets/avatars/avatar-07.svg","assets/avatars/avatar-08.svg","assets/credits.json","assets/index-BUQ5U-1c.js","assets/index-DR9Fjidg.css","assets/items/car-compact.png","assets/items/car-electric.png","assets/items/car-sedan.png","assets/items/headphones.png","assets/items/home-loft.png","assets/items/home-studio.png","assets/items/home-townhouse.png","assets/items/laptop.png","assets/licenses/CC0-1.0.txt","assets/licenses/DiceBear-Core-10.7.0-MIT.txt","assets/licenses/DiceBear-Styles-10.6.0-LICENSE.md","assets/licenses/pixel/FullMoon-Pixel-Internal.txt","assets/licenses/pixel/Kenney-Pixel-Car-Pack-2019.txt","assets/licenses/pixel/Kenney-Tiny-City-1.0.txt","assets/licenses/pixel/Kenney-Tiny-Factory-1.0.txt","assets/licenses/pixel/Kenney-Tiny-Town-1.1.txt","assets/scenes/datacenter.png","assets/scenes/district.png","index.html","licenses/DEPENDENCY_NOTICES.txt","restore-theme.js","theme.css"].map(path => new URL(path, ROOT).href);
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(URLS))));
self.addEventListener('activate', event => event.waitUntil(Promise.all([caches.keys().then(keys => Promise.all(keys.filter(key =>
  (key.startsWith(PREFIX) && key !== CACHE) ||
  (new URL(ROOT).pathname === '/' && /^fullmoon-static-[a-f0-9]{12}$/.test(key))
).map(key => caches.delete(key)))), self.clients.claim()])));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(ROOT)) return;
  event.respondWith(caches.open(CACHE).then(async cache => {
    // Module requests and precache fetches can have different Origin headers.
    // Every listed URL is a single, immutable file for this build.
    const url = new URL(event.request.url);
    const resource = url.origin + url.pathname;
    const cached = URLS.includes(resource)
      ? await cache.match(resource, {ignoreVary: true})
      : undefined;
    if (cached) return cached;
    try { return await fetch(event.request); } catch (error) {
      if (event.request.mode === 'navigate') return await cache.match(ROOT);
      throw error;
    }
  }));
});
