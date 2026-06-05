// Test cred1 with Bearer auth - try different flow_id values
const auth = 'Bearer VzNQIrinVWfsmUVDbzMX:AntbhyRlJBcbkVtKRZOy';
const url = 'https://xingchen-api.xf-yun.com/workflow/v1/chat/completions';

(async () => {
  // First, try without flow_id but with different model formats
  const tests = [
    { model: 'xingchen-plus', flow_id: '' },
    { model: 'xingchen-plus', flow_id: 'default' },
    { model: 'xingchen-plus', flow_id: '57aa3333' },
    { model: '4.0Ultra', flow_id: '57aa3333' },
    { model: 'generalv3.5', flow_id: '57aa3333' },
    { model: 'spark-v3.5', flow_id: '57aa3333' },
  ];

  for (let t of tests) {
    const body = {
      model: t.model,
      messages: [{ role: 'user', content: '你好' }],
      max_tokens: 10
    };
    if (t.flow_id) body.flow_id = t.flow_id;

    try {
      const r = await fetch(url, {
        method: 'POST',
        headers: { 'Authorization': auth, 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      const text = await r.text();
      console.log(`[${t.model} | flow_id: ${t.flow_id || 'none'}] Status: ${r.status}, Body: ${text.substring(0, 300)}`);
    } catch (e) {
      console.log(`[${t.model}] Error: ${e.message}`);
    }
  }
})();
