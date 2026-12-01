const express = require('express');
const mongoose = require('mongoose');
const authRoutes = require('../backend/src/routes/authRoutes');

const app = express();
app.use(express.json({ limit: '20kb' }));

// Reuse the MongoDB connection between warm Vercel function invocations.
let cached = global.__streamflixMongo;
if (!cached) cached = global.__streamflixMongo = { conn: null, promise: null };

async function connectDatabase() {
  if (cached.conn) return cached.conn;
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is missing. Add it in Vercel project Environment Variables.');
  if (!cached.promise) {
    cached.promise = mongoose.connect(process.env.MONGO_URI, {
      bufferCommands: false,
      serverSelectionTimeoutMS: 10000
    }).then((mongooseInstance) => mongooseInstance).catch((error) => {
      cached.promise = null;
      throw error;
    });
  }
  cached.conn = await cached.promise;
  return cached.conn;
}

app.get('/api/health', async (_req, res) => {
  try {
    await connectDatabase();
    res.json({ status: 'ok', database: 'connected', service: 'StreamFlix API' });
  } catch (error) {
    res.status(503).json({ status: 'error', message: 'Database connection is not configured or unavailable.' });
  }
});

app.use('/api', async (_req, res, next) => {
  try { await connectDatabase(); next(); }
  catch (error) {
    console.error('MongoDB connection error:', error.message);
    res.status(503).json({ message: 'Database is not connected. Please check the Vercel MONGO_URI environment variable and MongoDB Atlas network access.' });
  }
});
app.use('/api/auth', authRoutes);
app.use((err, _req, res, _next) => {
  console.error(err);
  if (err && err.code === 11000) return res.status(409).json({ message: 'An account with this email already exists.' });
  res.status(err.status || 500).json({ message: 'Something went wrong. Please try again.' });
});

module.exports = app;
