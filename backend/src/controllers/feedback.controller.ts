import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import axios from 'axios';

const prisma = new PrismaClient();
const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:8000';

export const getFeedback = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { sentiment, rating, limit = '50', offset = '0' } = req.query;
    
    const where: any = {};
    
    if (sentiment) where.sentimentLabel = sentiment as string;
    if (rating) where.rating = parseInt(rating as string);

    const feedback = await prisma.feedback.findMany({
      where,
      include: {
        customer: { select: { id: true, firstName: true, lastName: true, email: true } },
        transaction: { select: { id: true, totalAmount: true, transactionDate: true } },
      },
      take: parseInt(limit as string),
      skip: parseInt(offset as string),
      orderBy: { createdAt: 'desc' },
    });

    const total = await prisma.feedback.count({ where });

    res.json({
      success: true,
      data: feedback,
      pagination: { total, limit: parseInt(limit as string), offset: parseInt(offset as string) },
    });
  } catch (error) {
    next(error);
  }
};

export const createFeedback = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const feedbackData = req.body;

    const feedback = await prisma.feedback.create({
      data: feedbackData,
      include: {
        customer: { select: { id: true, firstName: true, lastName: true } },
      },
    });

    // Trigger sentiment analysis asynchronously if review text exists
    if (feedback.reviewText) {
      axios.post(`${ML_SERVICE_URL}/api/sentiment/analyze`, {
        feedback_id: feedback.id,
        text: feedback.reviewText,
        rating: feedback.rating,
      }).catch(err => console.error('Sentiment analysis error:', err.message));
    }

    res.status(201).json({
      success: true,
      data: feedback,
      message: 'Feedback submitted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getFeedbackById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };

    const feedback = await prisma.feedback.findUnique({
      where: { id },
      include: {
        customer: true,
        transaction: true,
      },
    });

    if (!feedback) {
      return res.status(404).json({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Feedback not found' },
      });
    }

    res.json({ success: true, data: feedback });
  } catch (error) {
    next(error);
  }
};

export const analyzeSentiment = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };

    const feedback = await prisma.feedback.findUnique({ where: { id } });

    if (!feedback || !feedback.reviewText) {
      return res.status(400).json({
        success: false,
        error: { code: 'INVALID_REQUEST', message: 'Feedback not found or has no review text' },
      });
    }

    const response = await axios.post(`${ML_SERVICE_URL}/api/sentiment/analyze`, {
      feedback_id: feedback.id,
      text: feedback.reviewText,
      rating: feedback.rating,
    });

    res.json({
      success: true,
      data: response.data,
      message: 'Sentiment analysis completed',
    });
  } catch (error) {
    next(error);
  }
};
