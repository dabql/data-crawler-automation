const urls = [
  'https://api.opencode.ai/v1',
  'https://api.opencode.ai',
  'https://api.opencode.ai/api/v1',
  'https://api.opencode.ai/api'
];

(async () => {
  for (let u of urls) {
    try {
      const r = await fetch(u, {
        method: 'GET',
        headers: { 'Authorization': 'Bearer sk-9dHKWG3OQnPXY7DyOyLhmoZd7kcMuTaPkKTcXh0ygrQodOeVhXAC7aIVqDbM9ves' }
      });
      console.log(`[${u}] Status: ${r.status}, Body: ${await r.text().catch(() => 'N/A')}`);
    } catch (e) {
      console.log(`[${u}] Error: ${e.message}`);
    }
  }
})();
