require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
const PORT = process.env.PORT || 3005;

app.use(express.json());
app.get('/', (req, res) => res.json({ message: 'Student Records API is running.' }));
app.use('/students', studentRoutes);

app.use((req, res) => res.status(404).json({ message: 'Route not found.' }));

app.use((error, req, res, next) => {
  console.error(error);
  if (error.code === 11000) {
    return res.status(400).json({ message: 'A student with this email already exists.' });
  }
  if (error.name === 'ValidationError') {
    return res.status(400).json({
      message: 'Validation failed.',
      errors: Object.values(error.errors).map(item => item.message)
    });
  }
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({ message: 'Invalid JSON request body.' });
  }
  res.status(500).json({ message: 'Internal server error.' });
});

connectDB()
  .then(() => app.listen(PORT, () => console.log(`Student API running at http://localhost:${PORT}`)))
  .catch(error => {
    console.error(`Database connection failed: ${error.message}`);
    process.exit(1);
  });
