import { Router, Response } from 'express';
import { prisma } from '../lib/prisma';
import { authenticate, authorize, AuthRequest } from '../middleware/auth';

const router = Router();

// GET /api/shipments — list all shipments (Dispatcher/Admin)
router.get('/', authenticate, authorize('ADMIN', 'DISPATCHER'), async (req: AuthRequest, res: Response) => {
  try {
    const shipments = await prisma.shipment.findMany({
      include: {
        cargoOwner: { select: { id: true, name: true, email: true } },
        driver: { select: { id: true, name: true, email: true, phone: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json(shipments);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch shipments.' });
  }
});

// POST /api/shipments — create a new shipment (Cargo Owner)
router.post('/', authenticate, authorize('CARGO_OWNER', 'ADMIN', 'DISPATCHER'), async (req: AuthRequest, res: Response) => {
  try {
    const { origin, destination, pickupLat, pickupLng, dropoffLat, dropoffLng, price } = req.body;

    const trackingNumber = `SR-${Date.now()}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`;

    const shipment = await prisma.shipment.create({
      data: {
        trackingNumber,
        cargoOwnerId: req.user!.id,
        origin,
        destination,
        pickupLat,
        pickupLng,
        dropoffLat,
        dropoffLng,
        price,
      },
    });

    // Create escrow ledger entry
    await prisma.ledger.create({
      data: {
        userId: req.user!.id,
        shipmentId: shipment.id,
        amount: price,
        type: 'ESCROW',
        description: `Cargo escrow held for shipment ${trackingNumber}`,
      },
    });

    res.status(201).json(shipment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create shipment.' });
  }
});

// PATCH /api/shipments/:id/assign — assign driver to shipment
router.patch('/:id/assign', authenticate, authorize('ADMIN', 'DISPATCHER'), async (req: AuthRequest, res: Response) => {
  try {
    const { driverId } = req.body;
    const shipment = await prisma.shipment.update({
      where: { id: req.params.id },
      data: { driverId, status: 'ASSIGNED' },
    });
    res.json(shipment);
  } catch {
    res.status(500).json({ error: 'Failed to assign driver.' });
  }
});

// PATCH /api/shipments/:id/status — update shipment status
router.patch('/:id/status', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { status } = req.body;
    const shipment = await prisma.shipment.update({
      where: { id: req.params.id },
      data: { status },
    });

    // If delivered, trigger payout entry
    if (status === 'DELIVERED' && shipment.driverId) {
      await prisma.ledger.create({
        data: {
          userId: shipment.driverId,
          shipmentId: shipment.id,
          amount: shipment.price * 0.85,
          type: 'PAYOUT',
          description: `Driver payout for shipment ${shipment.trackingNumber}`,
        },
      });
    }

    res.json(shipment);
  } catch {
    res.status(500).json({ error: 'Failed to update status.' });
  }
});

export default router;
