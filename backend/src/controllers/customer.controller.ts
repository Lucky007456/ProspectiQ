import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

export const getCustomers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { search, segment, limit = '50', offset = '0' } = req.query;
    
    const where: any = { isActive: true };
    
    if (search) {
      where.OR = [
        { firstName: { contains: search as string, mode: 'insensitive' } },
        { lastName: { contains: search as string, mode: 'insensitive' } },
        { email: { contains: search as string, mode: 'insensitive' } },
      ];
    }

    const customers = await prisma.customer.findMany({
      where,
      include: {
        scores: { orderBy: { calculatedAt: 'desc' }, take: 1 },
        churnPredictions: { orderBy: { predictedAt: 'desc' }, take: 1 },
        _count: {
          select: {
            walkIns: true,
            transactions: true,
            feedback: true,
          },
        },
      },
      take: parseInt(limit as string),
      skip: parseInt(offset as string),
      orderBy: { createdAt: 'desc' },
    });

    const total = await prisma.customer.count({ where });

    res.json({
      success: true,
      data: customers,
      pagination: {
        total,
        limit: parseInt(limit as string),
        offset: parseInt(offset as string),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getCustomerById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };

    const customer = await prisma.customer.findUnique({
      where: { id },
      include: {
        walkIns: { orderBy: { visitDate: 'desc' }, take: 10 },
        transactions: { orderBy: { transactionDate: 'desc' }, take: 10 },
        feedback: { orderBy: { createdAt: 'desc' }, take: 10 },
        disputes: { orderBy: { createdAt: 'desc' }, take: 10 },
        scores: { orderBy: { calculatedAt: 'desc' }, take: 1 },
        churnPredictions: { orderBy: { predictedAt: 'desc' }, take: 1 },
      },
    });

    if (!customer) {
      return res.status(404).json({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Customer not found' },
      });
    }

    res.json({ success: true, data: customer });
  } catch (error) {
    next(error);
  }
};

export const createCustomer = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const customerData = req.body;

    const customer = await prisma.customer.create({
      data: customerData,
    });

    res.status(201).json({
      success: true,
      data: customer,
      message: 'Customer created successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const updateCustomer = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };
    const updateData = req.body;

    const customer = await prisma.customer.update({
      where: { id },
      data: updateData,
    });

    res.json({
      success: true,
      data: customer,
      message: 'Customer updated successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const deleteCustomer = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };

    await prisma.customer.update({
      where: { id },
      data: { isActive: false },
    });

    res.json({
      success: true,
      message: 'Customer deactivated successfully',
    });
  } catch (error) {
    next(error);
  }
};
