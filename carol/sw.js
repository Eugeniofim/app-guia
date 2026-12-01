/* APOSENTADO (30/11/2026): o app da Carol mudou para https://lovelylondon.app.
   Quem tinha o app instalado neste endereço antigo recebe este service worker, que:
   - apaga SÓ os caches da Carol ('lovely-…') — neste endereço moram outros apps;
   - leva a janela para o endereço novo, no mesmo lugar (#/rota);
   - se desinstala. Sem 'fetch': tudo vai direto para a rede (a página de redirecionamento). */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    try { await self.clients.claim(); } catch (err) {}
    try {
      const ks = await caches.keys();
      await Promise.all(ks.filter((k) => k.startsWith('lovely-')).map((k) => caches.delete(k)));
    } catch (err) {}
    try {
      const janelas = await self.clients.matchAll({ type: 'window' });
      for (const c of janelas) { try { await c.navigate('https://lovelylondon.app/' + new URL(c.url).hash); } catch (err) {} }
    } catch (err) {}
    try { await self.registration.unregister(); } catch (err) {}
  })());
});
