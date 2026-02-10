import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import axios from 'axios';

const prisma = new PrismaClient();
const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:8000';

export const getWalkIns = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { outcome, startDate, endDate, limit = '50', offset = '0' } = req.query;
    
    const where: any = {};
    
    if (outcome) where.outcome = outcome as string;
    if (startDate || endDate) {
      where.visitDate = {};
      if (startDate) where.visitDate.gte = new Date(startDate as string);
      if (endDate) where.visitDate.lte = new Date(endDate as string);
    }

    const walkIns = await prisma.walkIn.findMany({
      where,
      include: {
        customer: true,
        staff: { select: { id: true, name: true, email: true } },
        conversionPrediction: true,
      },
      take: parseInt(limit as string),
      skip: parseInt(offset as string),
      orderBy: { visitDate: 'desc' },
    });

    const total = await prisma.walkIn.count({ where });

    res.json({
      success: true,
      data: walkIns,
      pagination: { total, limit: parseInt(limit as string), offset: parseInt(offset as string) },
    });
  } catch (error) {
    next(error);
  }
};

export const createWalkIn = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const walkInData = req.body;

    const walkIn = await prisma.walkIn.create({
      data: walkInData,
      include: {
        customer: true,
        staff: { select: { id: true, name: true } },
      },
    });

    // Trigger conversion prediction asynchronously
    if (walkIn.customerId) {
      axios.post(`${ML_SERVICE_URL}/api/predict/conversion`, {
        walk_in_id: walkIn.id,
        customer_id: walkIn.customerId,
        source: walkIn.source,
        purpose: walkIn.purpose,
        duration_minutes: walkIn.durationMinutes,
      }).catch(err => console.error('Conversion prediction error:', err.message));
    }

    res.status(201).json({
      success: true,
      data: walkIn,
      message: 'Walk-in logged successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getWalkInById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };

    const walkIn = await prisma.walkIn.findUnique({
      where: { id },
      include: {
        customer: true,
        staff: { select: { id: true, name: true, email: true } },
        conversionPrediction: true,
        transaction: true,
      },
    });

    if (!walkIn) {
      return res.status(404).json({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Walk-in not found' },
      });
    }

    res.json({ success: true, data: walkIn });
  } catch (error) {
    next(error);
  }
};

export const updateWalkIn = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };
    const updateData = req.body;

    const walkIn = await prisma.walkIn.update({
      where: { id },
      data: updateData,
      include: { customer: true, staff: { select: { id: true, name: true } } },
    });

    res.json({
      success: true,
      data: walkIn,
      message: 'Walk-in updated successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const deleteWalkIn = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };

    await prisma.walkIn.delete({ where: { id } });

    res.json({
      success: true,
      message: 'Walk-in deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
