# Assignment 1 – Product Management REST API

Install and run:

```bash
npm install
npm start
```

Server: `http://localhost:3001`

Routes:
- `GET /products`
- `GET /products/:id`
- `POST /products`
- `PUT /products/:id`
- `DELETE /products/:id`
- `GET /products/category/:category`

POST/PUT JSON example:
```json
{
  "name": "Keyboard",
  "category": "Electronics",
  "price": 799,
  "quantity": 12
}
```

Data is stored in memory and resets when the server restarts.
