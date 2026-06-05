const credentials = [
  { name: 'cred1', auth: 'VzNQIrinVWfsmUVDbzMX:AntbhyRlJBcbkVtKRZOy' },
  { name: 'cred2', auth: '7065c4ba812378702ea7e5a1dcf3f152' }
];

const models = ['xingchen-plus', 'xingchen-pro', 'xingchen-lite', 'spark-v3.5', '4.0Ultra'];

// Test with a simple flow_id
const testFlowId = 'default-flow';

(async () => {
  for (let c of credentials) {
    console.log(`\n=== Testing ${c.name} ===`);
    for (let m of models) {
      try {
        const r = await fetch('https://xingchen-api.xf-yun.com/workflow/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': c.auth,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            model: m,
            flow_id: testFlowId,
            messages: [{ role: 'user', content: '你好，请回复"OK"' }], // Use Chinese to test properly
            max_tokens: 20
          }),
          signal: AbortSignal.timeout(15000)
        });
        const body = await r.text();
        console.log(`[${m}] Status: ${r.status}, Body: ${body.substring(0, 500)}`);
      } catch (err) {
        console.log(`[${m}] Error: ${err.message}`);
      }
    }
  }
  console.log('\nDone');
})();
