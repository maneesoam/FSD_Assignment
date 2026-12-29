# Assignment 3 – Static File & Custom Header Server

Uses only Node's built-in `http` module.

```bash
npm start
```

Server: `http://localhost:3003`

- `GET /` – plain text greeting
- `GET /about` – HTML response with a custom `X-Powered-By` header
- `GET /info` – JSON request/server metadata
- Any other route or method – JSON 404 response
