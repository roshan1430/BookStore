/**
 * Test script to demonstrate tasks.
 * 1) Start server (npm start) in one terminal.
 * 2) Run this test in another terminal: node test.js
 */

const axios = require('axios');
const client = require('./client');
const BASE = 'http://localhost:3000';

async function run(){
  try {
    console.log("=== Registering user 'student' ===");
    await axios.post(`${BASE}/register`, { username: "student", password: "pass123" }).catch(e=>{});
    console.log("=== Logging in ===");
    const login = await axios.post(`${BASE}/login`, { username: "student", password: "pass123" });
    const token = login.data.token;
    console.log("Token:", token);

    // Task 10: get all books using callback-style function
    client.getAllBooksCallback((err, books) => {
      if(err) return console.error("Callback error:", err.message || err);
      console.log("All books (callback):", books);
    });

    // Task 11: search by ISBN (Promises)
    client.searchByISBN('9780143126560')
      .then(book => console.log("Found by ISBN (promise):", book.title))
      .catch(err => console.error("ISBN error:", err));

    // Task 12: search by author (async/await)
    const byAuthor = await client.searchByAuthor('Paulo Coelho');
    console.log("Books by author:", byAuthor.map(b=>b.title));

    // Task 13: search by title
    const byTitle = await client.searchByTitle('Hunger Games');
    console.log("Books by title:", byTitle.map(b=>b.title));

    // Task 8: Add/Modify review
    await axios.post(`${BASE}/books/9780143126560/review`, { review: "Lovely read!" }, { headers: { 'x-auth-token': token } });
    let reviews = (await axios.get(`${BASE}/books/9780143126560/review`)).data;
    console.log("Reviews after add:", reviews);

    // Modify review
    await axios.post(`${BASE}/books/9780143126560/review`, { review: "Even better the second time." }, { headers: { 'x-auth-token': token } });
    reviews = (await axios.get(`${BASE}/books/9780143126560/review`)).data;
    console.log("Reviews after modify:", reviews);

    // Task 9: Delete review
    await axios.delete(`${BASE}/books/9780143126560/review`, { headers: { 'x-auth-token': token } });
    reviews = (await axios.get(`${BASE}/books/9780143126560/review`)).data;
    console.log("Reviews after delete:", reviews);

  } catch (err) {
    console.error("Error in test:", err.response ? err.response.data : err.message);
  }
}

run();