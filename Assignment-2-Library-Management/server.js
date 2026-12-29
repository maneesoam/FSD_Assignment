const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3002;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let books = [
  { id: 1, title: 'The Alchemist', author: 'Paulo Coelho', category: 'Fiction', year: 1988 },
  { id: 2, title: 'Clean Code', author: 'Robert C. Martin', category: 'Technology', year: 2008 }
];
let nextId = 3;

app.get('/api/books', (req, res) => res.json(books));

app.post('/api/books', (req, res) => {
  const { title, author, category, year } = req.body;
  if (![title, author, category].every(v => typeof v === 'string' && v.trim()) ||
      !Number.isInteger(Number(year)) || Number(year) < 0) {
    return res.status(400).json({ message: 'Please provide a title, author, category and valid publication year.' });
  }
  const book = { id: nextId++, title: title.trim(), author: author.trim(), category: category.trim(), year: Number(year) };
  books.push(book);
  res.status(201).json(book);
});

app.put('/api/books/:id', (req, res) => {
  const book = books.find(b => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ message: 'Book not found.' });
  const { title, author, category, year } = req.body;
  if (![title, author, category].every(v => typeof v === 'string' && v.trim()) ||
      !Number.isInteger(Number(year)) || Number(year) < 0) {
    return res.status(400).json({ message: 'Please provide a title, author, category and valid publication year.' });
  }
  Object.assign(book, { title: title.trim(), author: author.trim(), category: category.trim(), year: Number(year) });
  res.json(book);
});

app.delete('/api/books/:id', (req, res) => {
  const index = books.findIndex(b => b.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Book not found.' });
  books.splice(index, 1);
  res.json({ message: 'Book deleted successfully.' });
});

app.listen(PORT, () => console.log(`Library app running at http://localhost:${PORT}`));
