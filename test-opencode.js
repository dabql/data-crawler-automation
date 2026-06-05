const keys = [
  'Bearer sk-9dHKWG3OQnPXY7DyOyLhmoZd7kcMuTaPkKTcXh0ygrQodOeVhXAC7aIVqDbM9ves',
  'sk-9dHKWG3OQnPXY7DyOyLhmoZd7kcMuTaPkKTcXh0ygrQodOeVhXAC7aIVqDbM9ves'
];
const urls = [
  '/v1/models',
  '/models',
  '/api/v1/models',
  '/api/models'
];

(async () => {
  for (let k of keys) {
    for (let u of urls) {
      try {
        const r = await fetch('https://api.opencode.ai' + u, {
          headers: { 'Authorization': k }
        });
        console.log(`[Key: ${k.substring(0, 15)}...][URL: ${u}] Status: ${r.status} Body: ${await r.text().catch(() => 'N/A')}`);
      } catch (e) {
        console.log(`[Key: ${k.substring(0, 15)}...][URL: ${u}] Error: ${e.message}`);
      }
    }
  }
})();
