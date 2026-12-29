# Node.js Assignments 1–5

This repository contains five separate Node.js assignments. Each assignment has its own folder and `package.json`.

## Requirements
- Node.js 18 or newer
- npm
- MongoDB only for Assignment 5 (local MongoDB or MongoDB Atlas)

## Run an assignment
Open a terminal in the assignment folder, then run:

```bash
npm install
npm start
```

Use the port and route information in that assignment's README.

## Important
- Assignment 1 and Assignment 2 use in-memory arrays. Data resets when the server restarts.
- Assignment 4 also uses in-memory sample data; it demonstrates GraphQL relationships and booking validation, not persistent storage.
- Assignment 5 uses MongoDB. Copy `.env.example` to `.env` and set `MONGODB_URI`.
- Never commit `.env` or `node_modules`.
