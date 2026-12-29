const express = require('express');
const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

let products = [
  { id: 1, name: 'Notebook', category: 'Stationery', price: 55, quantity: 20 },
  { id: 2, name: 'Wireless Mouse', category: 'Electronics', price: 499, quantity: 8 }
];
let nextId = 3;

const validProduct = (body) =>
  body && typeof body.name === 'string' && body.name.trim() &&
  typeof body.category === 'string' && body.category.trim() &&
  Number.isFinite(Number(body.price)) && Number(body.price) >= 0 &&
  Number.isInteger(Number(body.quantity)) && Number(body.quantity) >= 0;

app.get('/products', (req, res) => res.json(products));

app.get('/products/category/:category', (req, res) => {
  const result = products.filter(p =>
    p.category.toLowerCase() === req.params.category.toLowerCase()
  );
  if (!result.length) return res.status(404).json({ message: `No products found in category '${req.params.category}'.` });
  res.json(result);
});

app.get('/products/:id', (req, res) => {
  const product = products.find(p => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ message: `Product with ID ${req.params.id} not found.` });
  res.json(product);
});

app.post('/products', (req, res) => {
  if (!validProduct(req.body)) {
    return res.status(400).json({ message: 'Invalid product. Provide name, category, non-negative price and non-negative integer quantity.' });
  }
  const product = {
    id: nextId++,
    name: req.body.name.trim(),
    category: req.body.category.trim(),
    price: Number(req.body.price),
    quantity: Number(req.body.quantity)
  };
  products.push(product);
  res.status(201).json({ message: 'Product created successfully.', product });
});

app.put('/products/:id', (req, res) => {
  const product = products.find(p => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ message: `Product with ID ${req.params.id} not found.` });
  if (!validProduct(req.body)) {
    return res.status(400).json({ message: 'Invalid product. Provide name, category, non-negative price and non-negative integer quantity.' });
  }
  Object.assign(product, {
    name: req.body.name.trim(),
    category: req.body.category.trim(),
    price: Number(req.body.price),
    quantity: Number(req.body.quantity)
  });
  res.json({ message: 'Product updated successfully.', product });
});

app.delete('/products/:id', (req, res) => {
  const index = products.findIndex(p => p.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: `Product with ID ${req.params.id} not found.` });
  const deleted = products.splice(index, 1)[0];
  res.json({ message: 'Product deleted successfully.', product: deleted });
});

app.listen(PORT, () => console.log(`Product API running at http://localhost:${PORT}`));
