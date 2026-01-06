const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());

// connect DB
connectDB(process.env.MONGO_URI);

// mount API routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));

// health check
app.get('/api/health', (req, res) => res.json({ ok: true }));

// serve static (if you plan to host frontend from backend)
// app.use(express.static(path.join(__dirname, '../build')));
// app.get('*', (req, res) => res.sendFile(path.join(__dirname, '../build', 'index.html')));

// JSON error handler
app.use((err, req, res, next) => {
  const status = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  res.status(status).json({
    message: err.message || 'Server Error',
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

