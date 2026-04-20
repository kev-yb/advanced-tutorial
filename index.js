const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

let books = [
  { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', isbn: '978-0-7432-7356-5', available: true },
  { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee', isbn: '978-0-06-112008-4', available: true },
];
let nextId = 3;

// Get all books
app.get('/books', (req, res) => {
  res.json(books);
});

// Get a single book
app.get('/books/:id', (req, res) => {
  const book = books.find(b => b.id === parseInt(req.params.id));
  if (!book) return res.status(404).json({ error: 'Book not found' });
  res.json(book);
});

// Add a new book
app.post('/books', (req, res) => {
  const { title, author, isbn } = req.body;
  if (!title || !author) return res.status(400).json({ error: 'title and author are required' });
  const book = { id: nextId++, title, author, isbn: isbn || null, available: true };
  books.push(book);
  res.status(201).json(book);
});

// Update a book
app.put('/books/:id', (req, res) => {
  const book = books.find(b => b.id === parseInt(req.params.id));
  if (!book) return res.status(404).json({ error: 'Book not found' });
  const { title, author, isbn, available } = req.body;
  if (title !== undefined) book.title = title;
  if (author !== undefined) book.author = author;
  if (isbn !== undefined) book.isbn = isbn;
  if (available !== undefined) book.available = available;
  res.json(book);
});

// Delete a book
app.delete('/books/:id', (req, res) => {
  const index = books.findIndex(b => b.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Book not found' });
  books.splice(index, 1);
  res.status(204).send();
});

// Check out a book
app.patch('/books/:id/checkout', (req, res) => {
  const book = books.find(b => b.id === parseInt(req.params.id));
  if (!book) return res.status(404).json({ error: 'Book not found' });
  if (!book.available) return res.status(409).json({ error: 'Book is already checked out' });
  book.available = false;
  res.json(book);
});

// Return a book
app.patch('/books/:id/return', (req, res) => {
  const book = books.find(b => b.id === parseInt(req.params.id));
  if (!book) return res.status(404).json({ error: 'Book not found' });
  if (book.available) return res.status(409).json({ error: 'Book is not checked out' });
  book.available = true;
  res.json(book);
});

app.listen(PORT, () => {
  console.log(`Library API running on port ${PORT}`);
});
