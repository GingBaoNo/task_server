require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { errorHandler } = require('./middleware/errorHandler');

console.log('DATABASE_URL:', process.env.DATABASE_URL ? 'Loaded' : 'NOT FOUND');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Task API Backend Server',
    version: '1.0.0'
  });
});

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/tasks', require('./routes/taskRoutes'));

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server đang chạy trên cổng ${PORT}`);
});