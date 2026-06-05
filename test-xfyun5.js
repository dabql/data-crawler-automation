const auth = 'Bearer VzNQIrinVWfsmUVDbzMX:AntbhyRlJBcbkVtKRZOy';
const url = 'https://xingchen-api.xf-yun.com/workflow/v1/chat/completions';

(async () => {
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'Authorization': auth, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'xingchen-plus',
      flow_id: '57aa3333',
      messages: [{ role: 'user', content: '你好' }],
      max_tokens: 10,
      parameters: {}
    })
  });
  const text = await r.text();
  console.log('Status:', r.status);
  console.log('Body:', text);
})();
