# Experiment 5 — HTTP CRUD Routes
Run `node Experiment_05/routes-server.js`. Test using Postman/Thunder Client:
- GET `http://localhost:3002/students`
- POST same URL, JSON `{"name":"Neha","age":20}`
- PUT `http://localhost:3002/students/1`, JSON `{"name":"Asha Updated"}`
- DELETE `http://localhost:3002/students/1`
Data is stored in memory and resets when the server restarts.
