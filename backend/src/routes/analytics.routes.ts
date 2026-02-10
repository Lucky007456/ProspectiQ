import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import * as analyticsController from '../controllers/analytics.controller';

const router = Router();

router.get('/dashboard', authenticate, analyticsController.getDashboardStats);
router.get('/sales', authenticate, analyticsController.getSalesAnalytics);
router.get('/customers', authenticate, analyticsController.getCustomerAnalytics);
router.get('/basket-value', authenticate, analyticsController.getBasketValueAnalytics);
router.get('/churn-rate', authenticate, analyticsController.getChurnRate);

export default router;
