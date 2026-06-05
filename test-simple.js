const models = ['gpt-3.5-turbo', 'gpt-4o', 'claude-3-haiku-20240307', 'deepseek-chat'];

(async () => {
  for (let m of models) {
    try {
      const r = await fetch('https://api.opencode.ai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': 'Bearer sk-9dHKWG3OQnPXY7DyOyLhmoZd7kcMuTaPkKTcXh0ygrQodOeVhXAC7aIVqDbM9ves',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ model: m, messages: [{ role: 'user', content: 'hi' }], max_tokens: 5 })
      });
      const text = await r.text();
      console.log(`[${m}] Status: ${r.status}, Body: ${text.substring(0, 200)}`);
    } catch (e) {
      console.log(`[${m}] Error: ${e.message}`);
    }
  }
})();
