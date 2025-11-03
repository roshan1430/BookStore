# Bookshop API + Client Methods (Assignment)

This project implements a simple in-memory Bookshop API server (Express) and Node.js client functions using Axios to satisfy the assignment tasks.

## What's included
- `server.js` - Express server implementing endpoints for:
  - Get all books: `GET /books`
  - Get by ISBN: `GET /books/isbn/:isbn`
  - Get by author: `GET /books/author/:author`
  - Get by title: `GET /books/title/:title`
  - Get reviews: `GET /books/:isbn/review`
  - Register user: `POST /register` `{username,password}`
  - Login: `POST /login` `{username,password}` -> returns `{token}`
  - Add/Modify review: `POST /books/:isbn/review` `{review}` with header `x-auth-token: <token>`
  - Delete review: `DELETE /books/:isbn/review` with header `x-auth-token: <token>`

- `client.js` - Four client methods using Axios as required:
  1. `getAllBooksCallback(callback)` - Uses async/await internally and returns results through a callback (Task 10).
  2. `searchByISBN(isbn)` - Returns a Promise (Task 11).
  3. `searchByAuthor(author)` - Async/await function (Task 12).
  4. `searchByTitle(title)` - Async/await function (Task 13).

- `test.js` - Demonstration script that:
  - Registers and logs in a user.
  - Calls all four client methods.
  - Adds, modifies, and deletes a review (Tasks 8 & 9).

## How to run
1. Unzip the project.
2. Open a terminal and run:
   ```
   npm install
   npm start
   ```
   This starts the server on port 3000.
3. In another terminal run:
   ```
   node test.js
   ```
   This will demonstrate the client methods and review actions.

## Notes
- Authentication is simplified (not secure) for assignment/demo purposes.
- Data is in-memory — restarting the server resets data.
- The server and client run on `localhost:3000` by default.

Good luck with your submission! Make sure to push the folder to GitHub and submit the link (Task 14).