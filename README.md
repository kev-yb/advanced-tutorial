# Library Books API

This is a test.

A simple REST API built with Express.js for librarians to manage books.

## Getting Started

```bash
npm install
npm start
```

Server runs on port 3000 by default.

## Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/books` | List all books |
| GET | `/books/:id` | Get a single book |
| POST | `/books` | Add a new book |
| PUT | `/books/:id` | Update a book |
| DELETE | `/books/:id` | Remove a book |
| PATCH | `/books/:id/checkout` | Check out a book |
| PATCH | `/books/:id/return` | Return a book |

## Example

```bash
# Add a book
curl -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d '{"title": "1984", "author": "George Orwell"}'

# Check out a book
curl -X PATCH http://localhost:3000/books/1/checkout
```
