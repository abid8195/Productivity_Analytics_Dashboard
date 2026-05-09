import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import entryRoutes from './routes/entries.js';

// ============================================================
// Express API server — entry point
// ============================================================

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/entries', entryRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 ProdTrack API server running on http://localhost:${PORT}`);
});

export default app;
