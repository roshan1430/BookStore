/**
 * Simple Bookshop API (in-memory) for assignment tasks.
 * Run: npm install
 * Run server: npm start
 */
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(bodyParser.json());

let books = [
  { isbn: "9780143126560", title: "The Alchemist", author: "Paulo Coelho", reviews: {} },
  { isbn: "9780439023528", title: "The Hunger Games", author: "Suzanne Collins", reviews: {} },
  { isbn: "9780261103573", title: "The Lord of the Rings", author: "J.R.R. Tolkien", reviews: {} },
];

let users = []; // {username, password}
let sessions = {}; // token -> username (very simple token)

// Helpers
function findBookByISBN(isbn){ return books.find(b => b.isbn === isbn); }

// Routes

// Task 1 & 10: Get all books
app.get('/books', (req, res) => {
  res.json(books.map(b => ({ isbn: b.isbn, title: b.title, author: b.author })));
});

// Task 2: Get books by ISBN
app.get('/books/isbn/:isbn', (req, res) => {
  const b = findBookByISBN(req.params.isbn);
  if(!b) return res.status(404).json({error: "Book not found"});
  res.json(b);
});

// Task 3: Get all books by Author
app.get('/books/author/:author', (req, res) => {
  const author = req.params.author.toLowerCase();
  const result = books.filter(b => b.author.toLowerCase().includes(author));
  res.json(result);
});

// Task 4: Get all books by Title
app.get('/books/title/:title', (req, res) => {
  const title = req.params.title.toLowerCase();
  const result = books.filter(b => b.title.toLowerCase().includes(title));
  res.json(result);
});

// Task 5: Get book review
app.get('/books/:isbn/review', (req, res) => {
  const b = findBookByISBN(req.params.isbn);
  if(!b) return res.status(404).json({error:"Book not found"});
  res.json(b.reviews);
});

// Task 6: Register new user
app.post('/register', (req, res) => {
  const { username, password } = req.body;
  if(!username || !password) return res.status(400).json({error:"username & password required"});
  if(users.find(u => u.username === username)) return res.status(400).json({error:"User exists"});
  users.push({ username, password });
  res.json({ message: "User registered" });
});

// Task 7: Login
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const u = users.find(u => u.username === username && u.password === password);
  if(!u) return res.status(401).json({error:"Invalid credentials"});
  // create a simple token
  const token = `${username}-token-${Date.now()}`;
  sessions[token] = username;
  res.json({ token });
});

// Middleware to authenticate
function auth(req, res, next){
  const token = req.headers['x-auth-token'];
  if(!token || !sessions[token]) return res.status(401).json({error:"Unauthorized"});
  req.username = sessions[token];
  next();
}

// Task 8: Add/Modify book review (registered user)
app.post('/books/:isbn/review', auth, (req, res) => {
  const b = findBookByISBN(req.params.isbn);
  if(!b) return res.status(404).json({error:"Book not found"});
  const { review } = req.body;
  if(!review) return res.status(400).json({error:"Review text required"});
  b.reviews[req.username] = review; // add/modify by username
  res.json({ message: "Review added/updated", reviews: b.reviews });
});

// Task 9: Delete book review by that user
app.delete('/books/:isbn/review', auth, (req, res) => {
  const b = findBookByISBN(req.params.isbn);
  if(!b) return res.status(404).json({error:"Book not found"});
  if(b.reviews[req.username]) {
    delete b.reviews[req.username];
    return res.json({ message: "Review deleted", reviews: b.reviews });
  }
  res.status(404).json({ error: "Review by user not found" });
});

// Allow adding sample book (not required)
app.post('/books', (req, res) => {
  const { isbn, title, author } = req.body;
  if(!isbn || !title || !author) return res.status(400).json({error:"isbn,title,author required"});
  if(findBookByISBN(isbn)) return res.status(400).json({error:"ISBN exists"});
  books.push({ isbn, title, author, reviews: {} });
  res.json({ message: "Book added" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log("Server running on port", PORT));