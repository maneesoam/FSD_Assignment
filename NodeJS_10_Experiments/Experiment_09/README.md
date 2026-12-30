# Experiment 9 — Express + MongoDB Students REST API
Configure MongoDB:
1. Copy the root `.env.example` to `.env`.
2. Set `MONGO_URI` to your local or Atlas connection string.
3. Run `npm install`, then `node Experiment_09/server.js`.

Base URL: `http://localhost:5000`
- POST `/students` — JSON: `{"name":"Asha","age":21,"course":"CSE"}`
- GET `/students` — list all students
- PUT `/students/:id` — update by MongoDB `_id`
- DELETE `/students/:id` — delete by MongoDB `_id`

Use Postman or Thunder Client to test the endpoints.
