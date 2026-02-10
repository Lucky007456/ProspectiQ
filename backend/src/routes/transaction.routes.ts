import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import * as transactionController from '../controllers/transaction.controller';

const router = Router();

router.get('/', authenticate, transactionController.getTransactions);
router.post('/', authenticate, transactionController.createTransaction);
router.get('/:id', authenticate, transactionController.getTransactionById);
router.put('/:id', authenticate, transactionController.updateTransaction);
router.delete('/:id', authenticate, transactionController.deleteTransaction);

export default router;
