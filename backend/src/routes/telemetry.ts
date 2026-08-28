import { Router, Response } from 'express';
import { prisma } from '../lib/prisma';
import { authenticate, AuthRequest } from '../middleware/auth';

const router = Router();

// POST /api/telemetry/ping — driver submits GPS location
router.post('/ping', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { latitude, longitude, speed, heading } = req.body;

    // Persist to database
    const log = await prisma.telemetryLog.create({
      data: {
        driverId: req.user!.id,
        latitude,
        longitude,
        speed: speed || 0,
        heading: heading || 0,
      },
    });

    res.status(201).json({ success: true, log });
  } catch (err) {
    res.status(500).json({ error: 'Failed to record telemetry ping.' });
  }
});

// GET /api/telemetry/drivers — get latest location of all active drivers
router.get('/drivers', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    // Get the most recent telemetry log for each driver
    const latest = await prisma.$queryRaw<Array<{
      driverId: string;
      latitude: number;
      longitude: number;
      speed: number;
      heading: number;
      timestamp: Date;
    }>>`
      SELECT DISTINCT ON ("driverId") 
        "driverId", latitude, longitude, speed, heading, timestamp
      FROM "TelemetryLog"
      ORDER BY "driverId", timestamp DESC
    `;

    res.json(latest);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch driver locations.' });
  }
});

export default router;
