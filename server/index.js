require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');

// Import routes
const areasRouter = require('./routes/areas');
const smesRouter = require('./routes/smes');
const productsRouter = require('./routes/products');
const residentsRouter = require('./routes/residents');
const votesRouter = require('./routes/votes');
const leaderboardRouter = require('./routes/leaderboard');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} | ${req.method} ${req.url}`);
  next();
});

// Routes
app.use('/api/areas', areasRouter);
app.use('/api/smes', smesRouter);
app.use('/api/products', productsRouter);
app.use('/api/residents', residentsRouter);
app.use('/api/votes', votesRouter);
app.use('/api/leaderboard', leaderboardRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ success: false, message: 'Internal server error' });
});

// Start server
async function start() {
  try {
    await sequelize.authenticate();
    console.log('✓ Database connection established');
    await sequelize.sync();
    console.log('✓ Models synced');
    app.listen(PORT, () => {
      console.log(`\n🚀 CultureConnect API running on http://localhost:${PORT}`);
      console.log(`   Health check: http://localhost:${PORT}/api/health`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();
