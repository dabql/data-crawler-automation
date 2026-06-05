// Test various chat models
const models = [
  'gpt-4o', 'gpt-4o-mini', 'gpt-3.5-turbo', 'gpt-4',
  'claude-3-5-sonnet-20241022', 'claude-3-haiku-20240307',
  'deepseek-chat', 'deepseek-coder',
  'gemini-pro', 'gemini-1.5-flash',
  'qwen-turbo', 'qwen-plus',
  'llama-3.1-70b', 'llama-3.1-8b',
  'moonshot-v1-8k', 'yi-large',
  'doubao-pro-32k', 'spark-v3.5',
  'baichuan2-13b', 'chatglm-turbo'
];

(async () => {
  for (let m of models) {
    try {
      const r = await fetch('https://api.opencode.ai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': 'Bearer sk-9dHKWG3OQnPXY7DyOyLhmoZd7kcMuTaPkKTcXh0ygrQodOeVhXAC7aIVqDbM9ves',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ model: m, messages: [{ role: 'user', content: 'say ok' }], max_tokens: 5 }),
        signal: AbortSignal.timeout(10000)
      });
      const body = await r.text();
      if (body !== 'Not Found' && r.status !== 200) {
        console.log(`FAIL(${r.status}): ${m} -> ${body.substring(0, 100)}`);
      } else if (body === 'Not Found') {
        // skip
      } else {
        console.log(`OK: ${m} -> ${body.substring(0, 200)}`);
      }
    } catch (e) {
      console.log(`ERR: ${m} -> ${e.message}`);
    }
  }
  console.log('Done');
})();
