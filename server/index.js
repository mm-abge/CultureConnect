require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
const { requireAuth, requireRole } = require('./middleware/auth');

// Import routes
const authRouter = require('./routes/auth');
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

// --- Public routes ---
app.use('/api/auth', authRouter);

// Health check (public)
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// --- Protected routes ---

// Areas — read is public, write is admin only
app.use('/api/areas', (req, res, next) => {
  if (req.method === 'GET') return next();
  requireAuth(req, res, () => requireRole('admin')(req, res, next));
});
app.use('/api/areas', areasRouter);

// SMEs — read is public, write is admin only
app.use('/api/smes', (req, res, next) => {
  if (req.method === 'GET') return next();
  requireAuth(req, res, () => requireRole('admin')(req, res, next));
});
app.use('/api/smes', smesRouter);

// Products — read is public, write is admin or sme
app.use('/api/products', (req, res, next) => {
  if (req.method === 'GET') return next();
  requireAuth(req, res, () => requireRole('admin', 'sme')(req, res, next));
});
app.use('/api/products', productsRouter);

// Residents — read is public, write is admin
app.use('/api/residents', (req, res, next) => {
  if (req.method === 'GET') return next();
  requireAuth(req, res, () => requireRole('admin')(req, res, next));
});
app.use('/api/residents', residentsRouter);

// Votes — read is public, write requires any auth (resident or admin)
app.use('/api/votes', (req, res, next) => {
  if (req.method === 'GET') return next();
  requireAuth(req, res, () => requireRole('admin', 'resident')(req, res, next));
});
app.use('/api/votes', votesRouter);

// Leaderboard — fully public (read-only)
app.use('/api/leaderboard', leaderboardRouter);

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
