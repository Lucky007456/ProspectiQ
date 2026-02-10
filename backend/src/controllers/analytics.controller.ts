import { Request, Response, NextFunction } from 'express';
import { PrismaClient, Prisma } from '@prisma/client';

const prisma = new PrismaClient();

export const getDashboardStats = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const [
      totalCustomers,
      todayWalkIns,
      todayTransactions,
      todayRevenue,
      highRiskCustomers,
      pendingDisputes,
      recentFeedback,
    ] = await Promise.all([
      prisma.customer.count({ where: { isActive: true } }),
      prisma.walkIn.count({ where: { visitDate: { gte: today } } }),
      prisma.transaction.count({ where: { transactionDate: { gte: today } } }),
      prisma.transaction.aggregate({
        where: { transactionDate: { gte: today } },
        _sum: { totalAmount: true },
      }),
      prisma.churnPrediction.count({
        where: {
          riskLevel: { in: ['HIGH', 'CRITICAL'] },
          validUntil: { gte: new Date() },
        },
      }),
      prisma.dispute.count({ where: { status: { in: ['OPEN', 'IN_PROGRESS'] } } }),
      prisma.feedback.count({
        where: {
          createdAt: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
        },
      }),
    ]);

    res.json({
      success: true,
      data: {
        totalCustomers,
        todayWalkIns,
        todayTransactions,
        todayRevenue: todayRevenue._sum.totalAmount || 0,
        highRiskCustomers,
        pendingDisputes,
        recentFeedback,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getSalesAnalytics = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { period = '30' } = req.query;
    const days = parseInt(period as string);
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const transactions = await prisma.transaction.findMany({
      where: { transactionDate: { gte: startDate } },
      select: {
        transactionDate: true,
        totalAmount: true,
      },
      orderBy: { transactionDate: 'asc' },
    });

    const dailyRevenue = transactions.reduce((acc: any, txn: any) => {
      const date = txn.transactionDate.toISOString().split('T')[0];
      if (!acc[date]) {
        acc[date] = { date, revenue: 0, count: 0 };
      }
      acc[date].revenue += Number(txn.totalAmount);
      acc[date].count += 1;
      return acc;
    }, {});

    res.json({
      success: true,
      data: Object.values(dailyRevenue),
    });
  } catch (error) {
    next(error);
  }
};

export const getCustomerAnalytics = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const segmentDistribution = await prisma.customerScore.groupBy({
      by: ['segment'],
      _count: { segment: true },
      orderBy: { _count: { segment: 'desc' } },
    });

    const sentimentDistribution = await prisma.feedback.groupBy({
      by: ['sentimentLabel'],
      _count: { sentimentLabel: true },
      where: { sentimentLabel: { not: null } },
    });

    res.json({
      success: true,
      data: {
        segmentDistribution,
        sentimentDistribution,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getBasketValueAnalytics = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { period = '30' } = req.query;
    const days = parseInt(period as string);
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const result = await prisma.transaction.aggregate({
      where: { transactionDate: { gte: startDate } },
      _avg: { totalAmount: true },
      _max: { totalAmount: true },
      _min: { totalAmount: true },
      _count: true,
    });

    res.json({
      success: true,
      data: {
        average: result._avg.totalAmount || 0,
        max: result._max.totalAmount || 0,
        min: result._min.totalAmount || 0,
        totalTransactions: result._count,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getChurnRate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const [totalActive, recentActivity] = await Promise.all([
      prisma.customer.count({ where: { isActive: true } }),
      prisma.customer.count({
        where: {
          isActive: true,
          OR: [
            { walkIns: { some: { visitDate: { gte: thirtyDaysAgo } } } },
            { transactions: { some: { transactionDate: { gte: thirtyDaysAgo } } } },
          ],
        },
      }),
    ]);

    const churnRate = totalActive > 0 ? ((totalActive - recentActivity) / totalActive) * 100 : 0;

    res.json({
      success: true,
      data: {
        totalActiveCustomers: totalActive,
        recentlyActiveCustomers: recentActivity,
        inactiveCustomers: totalActive - recentActivity,
        churnRate: Math.round(churnRate * 100) / 100,
      },
    });
  } catch (error) {
    next(error);
  }
};
