$response = Invoke-WebRequest -Uri 'https://wishub-x6.ctyun.cn/v1/models' -Headers @{'Authorization'='Bearer 49c6e1ba9245463e8109fd4f29c48e8e'} -Method Get -UseBasicParsing
$response.Content
