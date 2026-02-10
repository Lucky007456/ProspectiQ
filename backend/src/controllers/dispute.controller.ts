import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getDisputes = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { status, priority, customerId, limit = '50', offset = '0' } = req.query;
    
    const where: any = {};
    if (status) where.status = status as string;
    if (priority) where.priority = priority as string;
    if (customerId) where.customerId = customerId as string;

    const disputes = await prisma.dispute.findMany({
      where,
      include: {
        customer: { select: { id: true, firstName: true, lastName: true, email: true } },
        assignee: { select: { id: true, name: true, email: true } },
        transaction: { select: { id: true, totalAmount: true, transactionDate: true } },
      },
      take: parseInt(limit as string),
      skip: parseInt(offset as string),
      orderBy: [
        { priority: 'desc' },
        { createdAt: 'desc' },
      ],
    });

    const total = await prisma.dispute.count({ where });

    res.json({
      success: true,
      data: disputes,
      pagination: { total, limit: parseInt(limit as string), offset: parseInt(offset as string) },
    });
  } catch (error) {
    next(error);
  }
};

export const createDispute = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const disputeData = req.body;

    const dispute = await prisma.dispute.create({
      data: { ...disputeData, status: 'Open' },
      include: {
        customer: { select: { id: true, firstName: true, lastName: true } },
      },
    });

    res.status(201).json({
      success: true,
      data: dispute,
      message: 'Dispute created successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getDisputeById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };

    const dispute = await prisma.dispute.findUnique({
      where: { id },
      include: {
        customer: true,
        transaction: true,
        assignee: { select: { id: true, name: true, email: true } },
      },
    });

    if (!dispute) {
      return res.status(404).json({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Dispute not found' },
      });
    }

    res.json({ success: true, data: dispute });
  } catch (error) {
    next(error);
  }
};

export const updateDispute = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };
    const updateData = req.body;

    const dispute = await prisma.dispute.update({
      where: { id },
      data: updateData,
      include: {
        customer: { select: { id: true, firstName: true, lastName: true } },
        assignee: { select: { id: true, name: true } },
      },
    });

    res.json({
      success: true,
      data: dispute,
      message: 'Dispute updated successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const resolveDispute = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };
    const { resolutionNotes, resolutionType, customerSatisfaction } = req.body;

    const dispute = await prisma.dispute.update({
      where: { id },
      data: {
        status: 'RESOLVED',
        resolvedAt: new Date(),
        resolutionNotes,
        resolutionType,
        customerSatisfaction,
      },
    });

    res.json({
      success: true,
      data: dispute,
      message: 'Dispute resolved successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const deleteDispute = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };

    await prisma.dispute.delete({ where: { id } });

    res.json({
      success: true,
      message: 'Dispute deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
