import { Router } from 'express';
import { z } from 'zod';
import prisma from '../config/database';
import { validate } from '../middleware/validate';
import { authenticate, AuthRequest } from '../middleware/auth';
import axios from 'axios';

const router = Router();

// Validation schemas
const createWalkInSchema = z.object({
  body: z.object({
    customerId: z.string().uuid().optional(),
    visitDate: z.string().datetime().optional(),
    source: z.string().optional(),
    purpose: z.string().optional(),
    staffId: z.string().uuid().optional(),
    durationMinutes: z.number().int().positive().optional(),
    outcome: z.enum(['CONVERTED', 'FOLLOW_UP', 'LOST']).optional(),
    notes: z.string().optional(),
    locationId: z.string().uuid().optional(),
    // New customer data if customerId not provided
    newCustomer: z.object({
      firstName: z.string().min(1),
      lastName: z.string().min(1),
      email: z.string().email(),
      phone: z.string().optional()
    }).optional()
  })
});

const updateWalkInSchema = z.object({
  body: z.object({
    source: z.string().optional(),
    purpose: z.string().optional(),
    durationMinutes: z.number().int().positive().optional(),
    outcome: z.enum(['CONVERTED', 'FOLLOW_UP', 'LOST']).optional(),
    notes: z.string().optional()
  })
});

// Get all walk-ins
router.get('/', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const { 
      page = '1', 
      limit = '10', 
      outcome,
      source,
      startDate,
      endDate,
      staffId
    } = req.query;
    
    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
    const take = parseInt(limit as string);
    
    const where: any = {};
    
    if (outcome) where.outcome = outcome;
    if (source) where.source = { contains: source as string, mode: 'insensitive' };
    if (staffId) where.staffId = staffId;
    if (startDate || endDate) {
      where.visitDate = {};
      if (startDate) where.visitDate.gte = new Date(startDate as string);
      if (endDate) where.visitDate.lte = new Date(endDate as string);
    }
    
    const [walkIns, total] = await Promise.all([
      prisma.walkIn.findMany({
        where,
        skip,
        take,
        orderBy: { visitDate: 'desc' },
        include: {
          customer: {
            select: { id: true, firstName: true, lastName: true, email: true }
          },
          staff: {
            select: { id: true, name: true }
          },
          conversionPrediction: true
        }
      }),
      prisma.walkIn.count({ where })
    ]);
    
    res.json({
      success: true,
      data: {
        walkIns,
        pagination: {
          page: parseInt(page as string),
          limit: take,
          total,
          totalPages: Math.ceil(total / take)
        }
      }
    });
  } catch (error) {
    next(error);
  }
});

// Get walk-in by ID
router.get('/:id', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const { id } = req.params as { id: string };
    
    const walkIn = await prisma.walkIn.findUnique({
      where: { id },
      include: {
        customer: true,
        staff: { select: { id: true, name: true, email: true } },
        location: { select: { id: true, name: true } },
        transaction: { include: { items: true } },
        conversionPrediction: true
      }
    });
    
    if (!walkIn) {
      return res.status(404).json({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Walk-in not found' }
      });
    }
    
    res.json({
      success: true,
      data: walkIn
    });
  } catch (error) {
    next(error);
  }
});

// Create walk-in
router.post('/', authenticate, validate(createWalkInSchema), async (req: AuthRequest, res, next) => {
  try {
    let { customerId, newCustomer, ...walkInData } = req.body;
    
    // Create new customer if provided
    if (!customerId && newCustomer) {
      const customer = await prisma.customer.create({
        data: newCustomer
      });
      customerId = customer.id;
    }
    
    // Use authenticated user as staff if not provided
    const staffId = walkInData.staffId || req.user?.id;
    
    const walkIn = await prisma.walkIn.create({
      data: {
        ...walkInData,
        customerId,
        staffId,
        visitDate: walkInData.visitDate ? new Date(walkInData.visitDate) : new Date()
      },
      include: {
        customer: {
          select: { id: true, firstName: true, lastName: true, email: true }
        },
        staff: {
          select: { id: true, name: true }
        }
      }
    });
    
    // Trigger conversion prediction from ML service
    let conversionPrediction = null;
    try {
      const mlServiceUrl = process.env.ML_SERVICE_URL || 'http://localhost:8000';
      const response = await axios.post(`${mlServiceUrl}/api/conversion/predict`, {
        walk_in_id: walkIn.id,
        customer_id: customerId,
        source: walkInData.source,
        purpose: walkInData.purpose,
        duration_minutes: walkInData.durationMinutes
      }, { timeout: 5000 });
      
      if (response.data) {
        conversionPrediction = await prisma.conversionPrediction.create({
          data: {
            walkInId: walkIn.id,
            customerId,
            conversionProbability: response.data.conversion_probability,
            predictedValue: response.data.predicted_value,
            recommendedProducts: response.data.recommended_products,
            bestApproach: response.data.best_approach
          }
        });
      }
    } catch (mlError) {
      console.log('ML service unavailable, skipping conversion prediction');
    }
    
    res.status(201).json({
      success: true,
      data: {
        ...walkIn,
        conversionPrediction
      },
      message: 'Walk-in logged successfully'
    });
  } catch (error) {
    next(error);
  }
});

// Update walk-in
router.put('/:id', authenticate, validate(updateWalkInSchema), async (req: AuthRequest, res, next) => {
  try {
    const { id } = req.params as { id: string };
    const data = req.body;
    
    const walkIn = await prisma.walkIn.update({
      where: { id },
      data,
      include: {
        customer: {
          select: { id: true, firstName: true, lastName: true, email: true }
        },
        conversionPrediction: true
      }
    });
    
    res.json({
      success: true,
      data: walkIn,
      message: 'Walk-in updated successfully'
    });
  } catch (error) {
    next(error);
  }
});

// Delete walk-in
router.delete('/:id', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const { id } = req.params as { id: string };
    
    await prisma.walkIn.delete({ where: { id } });
    
    res.json({
      success: true,
      message: 'Walk-in deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

// Get conversion prediction for walk-in
router.get('/:id/prediction', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const { id } = req.params as { id: string };
    
    const prediction = await prisma.conversionPrediction.findUnique({
      where: { walkInId: id }
    });
    
    if (!prediction) {
      return res.status(404).json({
        success: false,
        error: { code: 'NOT_FOUND', message: 'No prediction found for this walk-in' }
      });
    }
    
    res.json({
      success: true,
      data: prediction
    });
  } catch (error) {
    next(error);
  }
});

// Today's walk-ins summary
router.get('/stats/today', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const [walkIns, stats] = await Promise.all([
      prisma.walkIn.findMany({
        where: {
          visitDate: {
            gte: today,
            lt: tomorrow
          }
        },
        include: {
          customer: {
            select: { firstName: true, lastName: true }
          },
          conversionPrediction: true
        },
        orderBy: { visitDate: 'desc' }
      }),
      prisma.walkIn.groupBy({
        by: ['outcome'],
        where: {
          visitDate: {
            gte: today,
            lt: tomorrow
          }
        },
        _count: true
      })
    ]);
    
    res.json({
      success: true,
      data: {
        total: walkIns.length,
        walkIns,
        byOutcome: stats.reduce((acc: any, s: any) => ({
          ...acc,
          [s.outcome || 'pending']: s._count
        }), {})
      }
    });
  } catch (error) {
    next(error);
  }
});

export default router;
