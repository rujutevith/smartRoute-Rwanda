import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import http from 'http';
import { WebSocketServer, WebSocket } from 'ws';
import { askAssistant } from './ai/assistant';
import authRoutes from './routes/auth';
import shipmentRoutes from './routes/shipments';
import telemetryRoutes from './routes/telemetry';
import { authenticate, AuthRequest } from './middleware/auth';
import { prisma } from './lib/prisma';

dotenv.config();

const app = express();
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

// ─── Middleware ─────────────────────────────────────────────────────────────
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000' }));
app.use(express.json());

// ─── REST Routes ────────────────────────────────────────────────────────────
app.get('/', (_req, res) => {
  res.json({
    name: 'SmartRoute Rwanda API',
    version: '1.0.0',
    status: 'online',
    endpoints: {
      health: '/api/health',
      auth: '/api/auth/register | /api/auth/login',
      shipments: '/api/shipments',
      telemetry: '/api/telemetry/ping | /api/telemetry/drivers',
      ai: '/api/ai/chat',
    },
  });
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'SmartRoute Rwanda Backend v1.0', timestamp: new Date() });
});

app.use('/api/auth', authRoutes);
app.use('/api/shipments', shipmentRoutes);
app.use('/api/telemetry', telemetryRoutes);

// AI Logistics Chat Endpoint
app.post('/api/ai/chat', async (req, res) => {
  const { query } = req.body;
  if (!query) return res.status(400).json({ error: 'Query is required.' });
  const answer = await askAssistant(query);
  res.json({ answer });
});

// ─── WebSocket Telemetry Gateway ────────────────────────────────────────────
// Stores connected dispatcher clients
const dispatchers = new Set<WebSocket>();

wss.on('connection', (ws, req) => {
  const url = new URL(req.url || '/', `ws://localhost`);
  const clientType = url.searchParams.get('type') || 'dispatcher';

  if (clientType === 'dispatcher') {
    dispatchers.add(ws);
    console.log(`🗺️  Dispatcher connected. Total dispatchers: ${dispatchers.size}`);
  }

  ws.on('message', async (raw) => {
    try {
      const data = JSON.parse(raw.toString());
      const { type, payload } = data;

      if (type === 'TELEMETRY_PING' && payload) {
        const { driverId, latitude, longitude, speed, heading } = payload;

        // Persist to DB (non-blocking)
        prisma.telemetryLog.create({
          data: { driverId, latitude, longitude, speed: speed || 0, heading: heading || 0 },
        }).catch(console.error);

        // Broadcast to all connected dispatchers
        const broadcastMsg = JSON.stringify({ type: 'VEHICLE_UPDATE', payload });
        dispatchers.forEach((dispatcher) => {
          if (dispatcher.readyState === WebSocket.OPEN) {
            dispatcher.send(broadcastMsg);
          }
        });
      }
    } catch (err) {
      console.error('⚠️  Invalid WebSocket message:', err);
    }
  });

  ws.on('close', () => {
    dispatchers.delete(ws);
    console.log(`Dispatcher disconnected. Remaining: ${dispatchers.size}`);
  });

  // Send welcome handshake
  ws.send(JSON.stringify({ type: 'CONNECTED', payload: { message: 'SmartRoute Telemetry Gateway Active' } }));
});

// ─── Start Server ────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
  console.log(`\n🚀 SmartRoute Backend running on http://localhost:${PORT}`);
  console.log(`📡 WebSocket Gateway: ws://localhost:${PORT}`);
  console.log(`🗄️  Connected to: smartroute_db\n`);
});
