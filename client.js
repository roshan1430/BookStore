/**
 * Client methods using Axios as required by tasks:
 * - getAllBooksCallback(callback) -> async callback style
 * - searchByISBN(isbn) -> returns Promise
 * - searchByAuthor(author) -> async/await
 * - searchByTitle(title) -> async/await
 */

const axios = require('axios');
const BASE = 'http://localhost:3000';

function getAllBooksCallback(callback){
  // async callback function: wraps an async await call and returns results via Node-style callback
  (async () => {
    try {
      const res = await axios.get(`${BASE}/books`);
      callback(null, res.data);
    } catch (err) {
      callback(err);
    }
  })();
}

// Returns a Promise
function searchByISBN(isbn){
  return axios.get(`${BASE}/books/isbn/${isbn}`)
    .then(res => res.data)
    .catch(err => { throw err.response ? err.response.data : err; });
}

async function searchByAuthor(author){
  try {
    const res = await axios.get(`${BASE}/books/author/${encodeURIComponent(author)}`);
    return res.data;
  } catch (err) {
    throw err.response ? err.response.data : err;
  }
}

async function searchByTitle(title){
  try {
    const res = await axios.get(`${BASE}/books/title/${encodeURIComponent(title)}`);
    return res.data;
  } catch (err) {
    throw err.response ? err.response.data : err;
  }
}

module.exports = { getAllBooksCallback, searchByISBN, searchByAuthor, searchByTitle };