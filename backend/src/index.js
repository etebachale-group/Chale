import express from 'express';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB } from './config/db.js';
import { syncModels, SubscriptionPlan, User, Video } from './models/index.js';
import authRoutes from './routes/authRoutes.js';
import videoRoutes from './routes/videoRoutes.js';
import liveRoutes from './routes/liveRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import { errorHandler } from './middlewares/errorHandler.js';
import bcrypt from 'bcryptjs';

dotenv.config();
const app = express();
const server = http.createServer(app);
const io = new SocketIOServer(server, { cors: { origin: process.env.CORS_ORIGIN || '*' } });

// Basic Socket.IO events for chat and counters
io.on('connection', (socket) => {
  socket.on('join_live', (liveId) => { socket.join('live:'+liveId); io.to('live:'+liveId).emit('viewer_count', io.sockets.adapter.rooms.get('live:'+liveId)?.size || 0); });
  socket.on('leave_live', (liveId) => { socket.leave('live:'+liveId); });
  socket.on('new_message', ({ liveId, message, user }) => { io.to('live:'+liveId).emit('new_message', { message, user, ts: Date.now() }); });
  socket.on('like', ({ liveId }) => { io.to('live:'+liveId).emit('new_like'); });
});

app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') || '*', credentials: true }));
app.use(express.json());
app.use('/uploads', express.static(path.resolve(process.cwd(), process.env.UPLOAD_DIR || 'uploads')));

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRoutes);
app.use('/api/videos', videoRoutes);
app.use('/api/live', liveRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/admin', adminRoutes);
// TODO: add rate limiting and stricter CORS in production
// Example (commented):
// import rateLimit from 'express-rate-limit';
// app.use(rateLimit({ windowMs: 60_000, max: 120 }))

// Minimal OpenAPI doc (placeholder)
app.get('/api/openapi.json', (req, res) => {
  res.json({ openapi: '3.0.0', info: { title: 'Chalé API', version: '0.1.0' } });
});
app.use(errorHandler);

const PORT = Number(process.env.PORT || 5000);

async function bootstrap() {
  await connectDB();
  await syncModels();
  // Seed minimal data if empty
  const plans = await SubscriptionPlan.count();
  if (plans === 0) {
    await SubscriptionPlan.bulkCreate([
      { name: 'Gratis', price: 0, currency: 'XAF', access_level: 0, features: null, description: 'Acceso básico con anuncios' },
      { name: 'Básico', price: 499, currency: 'XAF', access_level: 1, features: null, description: 'Acceso sin anuncios' },
      { name: 'Exclusivo', price: 999, currency: 'XAF', access_level: 2, features: null, description: 'Contenido exclusivo' },
    ]);
  }
  const superExists = await User.findOne({ where: { email: 'superadmin@chale.local' } });
  if (!superExists) {
    const hash = await bcrypt.hash('Admin123!', 10);
    await User.create({ username: 'superadmin', email: 'superadmin@chale.local', password: hash, role: 'superadmin' });
  }
  server.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
}

bootstrap().catch((e) => { console.error(e); process.exit(1); });

export { io };
