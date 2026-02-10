import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import * as disputeController from '../controllers/dispute.controller';

const router = Router();

router.get('/', authenticate, disputeController.getDisputes);
router.post('/', authenticate, disputeController.createDispute);
router.get('/:id', authenticate, disputeController.getDisputeById);
router.put('/:id', authenticate, disputeController.updateDispute);
router.patch('/:id/resolve', authenticate, disputeController.resolveDispute);
router.delete('/:id', authenticate, disputeController.deleteDispute);

export default router;
