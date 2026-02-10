import { Router } from 'express';
import { z } from 'zod';
import prisma from '../config/database';
import { validate } from '../middleware/validate';
import { authenticate, AuthRequest } from '../middleware/auth';
import axios from 'axios';

const router = Router();

// Validation schemas
const createFeedbackSchema = z.object({
  body: z.object({
    customerId: z.string().uuid().optional(),
    transactionId: z.string().uuid().optional(),
    rating: z.number().int().min(1).max(5),
    reviewText: z.string().optional(),
    feedbackType: z.enum(['PRODUCT', 'SERVICE', 'STAFF', 'GENERAL']).optional(),
    channel: z.enum(['IN_STORE', 'EMAIL', 'SMS', 'WEBSITE', 'APP']).optional()
  })
});

const updateFeedbackSchema = z.object({
  body: z.object({
    rating: z.number().int().min(1).max(5).optional(),
    reviewText: z.string().optional(),
    feedbackType: z.enum(['PRODUCT', 'SERVICE', 'STAFF', 'GENERAL']).optional()
  })
});

// Get all feedback
router.get('/', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const { 
      page = '1', 
      limit = '10',
      rating,
      sentiment,
      feedbackType,
      startDate,
      endDate
    } = req.query;
    
    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
    const take = parseInt(limit as string);
    
    const where: any = {};
    
    if (rating) where.rating = parseInt(rating as string);
    if (sentiment) where.sentimentLabel = sentiment;
    if (feedbackType) where.feedbackType = feedbackType;
    if (startDate || endDate) {
      where.createdAt = {};
      if (startDate) where.createdAt.gte = new Date(startDate as string);
      if (endDate) where.createdAt.lte = new Date(endDate as string);
    }
    
    const [feedback, total, stats] = await Promise.all([
      prisma.feedback.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: 'desc' },
        include: {
          customer: {
            select: { id: true, firstName: true, lastName: true, email: true }
          },
          transaction: {
            select: { id: true, totalAmount: true, transactionDate: true }
          }
        }
      }),
      prisma.feedback.count({ where }),
      prisma.feedback.aggregate({
        where,
        _avg: { rating: true },
        _count: true
      })
    ]);
    
    res.json({
      success: true,
      data: {
        feedback,
        stats: {
          averageRating: stats._avg.rating,
          totalCount: stats._count
        },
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

// Get feedback by ID
router.get('/:id', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const { id } = req.params as { id: string };
    
    const feedback = await prisma.feedback.findUnique({
      where: { id },
      include: {
        customer: true,
        transaction: { include: { items: true } }
      }
    });
    
    if (!feedback) {
      return res.status(404).json({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Feedback not found' }
      });
    }
    
    res.json({
      success: true,
      data: feedback
    });
  } catch (error) {
    next(error);
  }
});

// Create feedback (with automatic sentiment analysis)
router.post('/', validate(createFeedbackSchema), async (req, res, next) => {
  try {
    const data = req.body;
    
    // Create feedback
    let feedback = await prisma.feedback.create({
      data: {
        ...data,
        channel: data.channel || 'WEBSITE'
      },
      include: {
        customer: {
          select: { id: true, firstName: true, lastName: true }
        }
      }
    });
    
    // Trigger sentiment analysis if review text exists
    if (data.reviewText) {
      try {
        const mlServiceUrl = process.env.ML_SERVICE_URL || 'http://localhost:8000';
        const response = await axios.post(`${mlServiceUrl}/api/sentiment/analyze`, {
          text: data.reviewText,
          feedback_id: feedback.id
        }, { timeout: 5000 });
        
        if (response.data) {
          feedback = await prisma.feedback.update({
            where: { id: feedback.id },
            data: {
              sentimentScore: response.data.sentiment_score,
              sentimentLabel: response.data.sentiment_label,
              keyPhrases: response.data.key_phrases || []
            },
            include: {
              customer: {
                select: { id: true, firstName: true, lastName: true }
              }
            }
          });
          
          // Create alert for negative sentiment
          if (response.data.sentiment_label === 'NEGATIVE') {
            await prisma.notification.create({
              data: {
                customerId: data.customerId,
                type: 'ALERT',
                channel: 'EMAIL',
                title: 'Negative Feedback Alert',
                message: `New negative feedback received: "${data.reviewText?.substring(0, 100)}..."`,
                scheduledAt: new Date(),
                triggerReason: 'Negative sentiment detected'
              }
            });
          }
        }
      } catch (mlError) {
        console.log('ML service unavailable, skipping sentiment analysis');
      }
    }
    
    res.status(201).json({
      success: true,
      data: feedback,
      message: 'Feedback submitted successfully'
    });
  } catch (error) {
    next(error);
  }
});

// Update feedback
router.put('/:id', authenticate, validate(updateFeedbackSchema), async (req: AuthRequest, res, next) => {
  try {
    const { id } = req.params as { id: string };
    const data = req.body;
    
    const feedback = await prisma.feedback.update({
      where: { id },
      data
    });
    
    res.json({
      success: true,
      data: feedback,
      message: 'Feedback updated successfully'
    });
  } catch (error) {
    next(error);
  }
});

// Delete feedback
router.delete('/:id', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const { id } = req.params as { id: string };
    
    await prisma.feedback.delete({ where: { id } });
    
    res.json({
      success: true,
      message: 'Feedback deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

// Trigger sentiment analysis manually
router.post('/:id/analyze', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const { id } = req.params as { id: string };
    
    const feedback = await prisma.feedback.findUnique({ where: { id } });
    
    if (!feedback) {
      return res.status(404).json({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Feedback not found' }
      });
    }
    
    if (!feedback.reviewText) {
      return res.status(400).json({
        success: false,
        error: { code: 'NO_TEXT', message: 'No review text to analyze' }
      });
    }
    
    const mlServiceUrl = process.env.ML_SERVICE_URL || 'http://localhost:8000';
    const response = await axios.post(`${mlServiceUrl}/api/sentiment/analyze`, {
      text: feedback.reviewText,
      feedback_id: feedback.id
    });
    
    const updatedFeedback = await prisma.feedback.update({
      where: { id },
      data: {
        sentimentScore: response.data.sentiment_score,
        sentimentLabel: response.data.sentiment_label,
        keyPhrases: response.data.key_phrases || []
      }
    });
    
    res.json({
      success: true,
      data: {
        feedback: updatedFeedback,
        analysis: response.data
      },
      message: 'Sentiment analysis completed'
    });
  } catch (error: any) {
    if (error.code === 'ECONNREFUSED') {
      return res.status(503).json({
        success: false,
        error: { code: 'ML_SERVICE_UNAVAILABLE', message: 'ML service is not available' }
      });
    }
    next(error);
  }
});

// Get sentiment distribution
router.get('/stats/sentiment', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const sentimentStats = await prisma.feedback.groupBy({
      by: ['sentimentLabel'],
      _count: true,
      _avg: { rating: true }
    });
    
    const ratingStats = await prisma.feedback.groupBy({
      by: ['rating'],
      _count: true
    });
    
    res.json({
      success: true,
      data: {
        bySentiment: sentimentStats,
        byRating: ratingStats
      }
    });
  } catch (error) {
    next(error);
  }
});

export default router;
