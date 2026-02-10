import { Router } from 'express';
import { z } from 'zod';
import prisma from '../config/database';
import { validate } from '../middleware/validate';
import { authenticate, AuthRequest } from '../middleware/auth';

const router = Router();

// Validation schemas
const createCustomerSchema = z.object({
  body: z.object({
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    email: z.string().email(),
    phone: z.string().optional(),
    dateOfBirth: z.string().datetime().optional(),
    gender: z.string().optional(),
    address: z.any().optional(),
    customerType: z.string().optional(),
    source: z.string().optional(),
    preferredContact: z.string().optional(),
    tags: z.array(z.string()).optional()
  })
});

const updateCustomerSchema = z.object({
  body: z.object({
    firstName: z.string().min(1).optional(),
    lastName: z.string().min(1).optional(),
    email: z.string().email().optional(),
    phone: z.string().optional(),
    dateOfBirth: z.string().datetime().optional(),
    gender: z.string().optional(),
    address: z.any().optional(),
    customerType: z.string().optional(),
    source: z.string().optional(),
    preferredContact: z.string().optional(),
    tags: z.array(z.string()).optional()
  })
});

// Get all customers with pagination & filters
router.get('/', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const { 
      page = '1', 
      limit = '10', 
      search, 
      segment, 
      sortBy = 'createdAt', 
      sortOrder = 'desc' 
    } = req.query;
    
    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
    const take = parseInt(limit as string);
    
    const where: any = { isActive: true };
    
    if (search) {
      where.OR = [
        { firstName: { contains: search as string, mode: 'insensitive' } },
        { lastName: { contains: search as string, mode: 'insensitive' } },
        { email: { contains: search as string, mode: 'insensitive' } },
        { phone: { contains: search as string } }
      ];
    }
    
    const [customers, total] = await Promise.all([
      prisma.customer.findMany({
        where,
        skip,
        take,
        orderBy: { [sortBy as string]: sortOrder },
        include: {
          scores: {
            orderBy: { calculatedAt: 'desc' },
            take: 1
          },
          churnPredictions: {
            orderBy: { predictedAt: 'desc' },
            take: 1
          },
          _count: {
            select: {
              walkIns: true,
              transactions: true,
              feedback: true
            }
          }
        }
      }),
      prisma.customer.count({ where })
    ]);
    
    // Transform data to include latest score and churn
    const transformedCustomers = customers.map((c: any) => ({
      ...c,
      latestScore: c.scores[0] || null,
      latestChurnPrediction: c.churnPredictions[0] || null,
      scores: undefined,
      churnPredictions: undefined
    }));
    
    res.json({
      success: true,
      data: {
        customers: transformedCustomers,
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

// Get customer by ID
router.get('/:id', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const { id } = req.params as { id: string };
    
    const customer = await prisma.customer.findUnique({
      where: { id },
      include: {
        walkIns: {
          orderBy: { visitDate: 'desc' },
          take: 10,
          include: {
            staff: { select: { id: true, name: true } },
            conversionPrediction: true
          }
        },
        transactions: {
          orderBy: { transactionDate: 'desc' },
          take: 10,
          include: {
            items: true
          }
        },
        feedback: {
          orderBy: { createdAt: 'desc' },
          take: 10
        },
        disputes: {
          orderBy: { createdAt: 'desc' },
          take: 5
        },
        scores: {
          orderBy: { calculatedAt: 'desc' },
          take: 5
        },
        churnPredictions: {
          orderBy: { predictedAt: 'desc' },
          take: 1
        }
      }
    });
    
    if (!customer) {
      return res.status(404).json({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Customer not found' }
      });
    }
    
    res.json({
      success: true,
      data: customer
    });
  } catch (error) {
    next(error);
  }
});

// Create customer
router.post('/', authenticate, validate(createCustomerSchema), async (req: AuthRequest, res, next) => {
  try {
    const data = req.body;
    
    const customer = await prisma.customer.create({
      data: {
        ...data,
        dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : null
      }
    });
    
    res.status(201).json({
      success: true,
      data: customer,
      message: 'Customer created successfully'
    });
  } catch (error) {
    next(error);
  }
});

// Update customer
router.put('/:id', authenticate, validate(updateCustomerSchema), async (req: AuthRequest, res, next) => {
  try {
    const { id } = req.params as { id: string };
    const data = req.body;
    
    const customer = await prisma.customer.update({
      where: { id },
      data: {
        ...data,
        dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : undefined
      }
    });
    
    res.json({
      success: true,
      data: customer,
      message: 'Customer updated successfully'
    });
  } catch (error) {
    next(error);
  }
});

// Delete customer (soft delete)
router.delete('/:id', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const { id } = req.params as { id: string };
    
    await prisma.customer.update({
      where: { id },
      data: { isActive: false }
    });
    
    res.json({
      success: true,
      message: 'Customer deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

// Get customer history
router.get('/:id/history', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const { id } = req.params as { id: string };
    
    const [walkIns, transactions, feedback, disputes] = await Promise.all([
      prisma.walkIn.findMany({
        where: { customerId: id },
        orderBy: { visitDate: 'desc' },
        include: {
          staff: { select: { name: true } },
          conversionPrediction: true
        }
      }),
      prisma.transaction.findMany({
        where: { customerId: id },
        orderBy: { transactionDate: 'desc' },
        include: { items: true }
      }),
      prisma.feedback.findMany({
        where: { customerId: id },
        orderBy: { createdAt: 'desc' }
      }),
      prisma.dispute.findMany({
        where: { customerId: id },
        orderBy: { createdAt: 'desc' }
      })
    ]);
    
    // Calculate summary stats
    const totalSpent = transactions.reduce((sum: number, t: any) => sum + Number(t.totalAmount), 0);
    const avgRating = feedback.length > 0 
      ? feedback.reduce((sum: number, f: any) => sum + f.rating, 0) / feedback.length 
      : null;
    
    res.json({
      success: true,
      data: {
        summary: {
          totalVisits: walkIns.length,
          totalTransactions: transactions.length,
          totalSpent,
          avgRating,
          totalFeedback: feedback.length,
          openDisputes: disputes.filter((d: any) => d.status === 'OPEN').length
        },
        walkIns,
        transactions,
        feedback,
        disputes
      }
    });
  } catch (error) {
    next(error);
  }
});

// Get customer score
router.get('/:id/score', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const { id } = req.params as { id: string };
    
    const score = await prisma.customerScore.findFirst({
      where: { customerId: id },
      orderBy: { calculatedAt: 'desc' }
    });
    
    if (!score) {
      return res.status(404).json({
        success: false,
        error: { code: 'NOT_FOUND', message: 'No score found for this customer' }
      });
    }
    
    res.json({
      success: true,
      data: score
    });
  } catch (error) {
    next(error);
  }
});

export default router;
