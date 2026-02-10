import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import * as aiController from '../controllers/ai.controller';

const router = Router();

router.post('/sentiment', authenticate, aiController.analyzeSentiment);
router.post('/predict/churn', authenticate, aiController.predictChurn);
router.post('/predict/conversion', authenticate, aiController.predictConversion);
router.post('/forecast/sales', authenticate, aiController.forecastSales);
router.post('/score/customer', authenticate, aiController.scoreCustomer);
router.post('/segment/customers', authenticate, aiController.segmentCustomers);

export default router;
