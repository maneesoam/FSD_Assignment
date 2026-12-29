# Assignment 5 – Student Records REST API with MongoDB

## Setup
1. Install Node.js 18+ and start MongoDB locally, or create a MongoDB Atlas database.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env`.
4. Set `MONGODB_URI` in `.env`. Example local URI:
   `mongodb://127.0.0.1:27017/student_records`
5. Start:
   ```bash
   npm start
   ```

Server: `http://localhost:3005`

## API routes
- `POST /students` – create a student (201)
- `GET /students` – list all students
- `GET /students?minAge=20` – list students aged 20 or older
- `GET /students/:id` – fetch by MongoDB ObjectId
- `PUT /students/:id` – update fields using `$set`
- `DELETE /students/:id` – delete a student

POST example:
```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "age": 20,
  "course": "Computer Science"
}
```

PUT example:
```json
{ "age": 21, "course": "Data Science" }
```

The `.env` file is intentionally excluded from Git. Commit `.env.example`, never your real database credentials.
