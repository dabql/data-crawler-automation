// Test with parameters field
const auth = 'Bearer VzNQIrinVWfsmUVDbzMX:AntbhyRlJBcbkVtKRZOy';
const url = 'https://xingchen-api.xf-yun.com/workflow/v1/chat/completions';

(async () => {
  const tests = [
    { model: 'xingchen-plus', flow_id: '57aa3333', parameters: {} },
    { model: '4.0Ultra', flow_id: '57aa3333', parameters: {} },
    { model: 'generalv3.5', flow_id: '57aa3333', parameters: {} },
  ];

  for (let t of tests) {
    try {
      const r = await fetch(url, {
        method: 'POST',
        headers: { 'Authorization': auth, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: t.model,
          flow_id: t.flow_id,
          messages: [{ role: 'user', content: '你好' }],
          max_tokens: 10,
          parameters: t.parameters
        })
      });
      const text = await r.text();
      console.log(`[${t.model}] Status: ${r.status}`);
      if (r.status === 200) {
        const json = JSON.parse(text);
        if (json.choices && json.choices[0]) {
          console.log(`  Response: ${json.choices[0].message.content}`);
        } else {
          console.log(`  Full: ${text.substring(0, 200)}`);
        }
      } else {
        console.log(`  Body: ${text.substring(0, 200)}`);
      }
    } catch (e) {
      console.log(`[${t.model}] Error: ${e.message}`);
    }
  }
})();
