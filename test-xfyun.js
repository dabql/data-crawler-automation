// Test iFlytek Xingchen API
const endpoints = [
  {
    name: 'cred1 (key:secret)',
    auth: 'Bearer VzNQIrinVWfsmUVDbzMX:AntbhyRlJBcbkVtKRZOy'
  },
  {
    name: 'cred2',
    auth: 'Bearer 7065c4ba812378702ea7e5a1dcf3f152'
  }
];

const models = [
  'xingchen-plus',
  'xingchen-pro',
  'xingchen-lite',
  'xingchen-v2',
  'generalv3.5',
  'general',
  '4.0Ultra',
  'generalv3',
  'spark-v3.5',
  'spark-v4'
];

(async () => {
  // Test models endpoint first
  for (let e of endpoints) {
    try {
      const r = await fetch('https://xingchen-api.xf-yun.com/workflow/v1/models', {
        headers: { 'Authorization': e.auth }
      });
      const body = await r.text();
      console.log(`[${e.name}] /models Status: ${r.status}, Body: ${body.substring(0, 300)}`);
    } catch (err) {
      console.log(`[${e.name}] /models Error: ${err.message}`);
    }
  }

  // Test chat completions
  for (let e of endpoints) {
    for (let m of models) {
      try {
        const r = await fetch('https://xingchen-api.xf-yun.com/workflow/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': e.auth,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ model: m, messages: [{ role: 'user', content: 'say ok' }], max_tokens: 5 }),
          signal: AbortSignal.timeout(10000)
        });
        const body = await r.text();
        if (body !== 'Not Found') {
          console.log(`[${e.name}] ${m}: Status ${r.status}, Body: ${body.substring(0, 200)}`);
        }
      } catch (err) {
        console.log(`[${e.name}] ${m}: Error: ${err.message}`);
      }
    }
  }
  console.log('Done');
})();
