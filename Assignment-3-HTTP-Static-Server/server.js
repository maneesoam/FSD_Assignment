const http = require('http');
const PORT = process.env.PORT || 3003;

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'GET' && url.pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Hello! Welcome to the Node.js HTTP server.');
  }

  if (req.method === 'GET' && url.pathname === '/about') {
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Powered-By': 'Node.js Built-in HTTP Module'
    });
    return res.end(`<!doctype html><html><head><title>About</title></head>
      <body><h1>About This Server</h1><p>This HTML page is served using http.createServer().</p></body></html>`);
  }

  if (req.method === 'GET' && url.pathname === '/info') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify({
      server: 'Node.js HTTP Server',
      method: req.method,
      url: req.url,
      httpVersion: req.httpVersion,
      userAgent: req.headers['user-agent'] || 'Not provided',
      host: req.headers.host || 'Not provided',
      timestamp: new Date().toISOString()
    }, null, 2));
  }

  res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify({ error: '404 Not Found', message: `No route found for ${req.method} ${url.pathname}` }));
});

server.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
