import express from 'express';
import { placeOrder, getUserOrders, getMerchantOrders, updateOrderStatus } from '../controllers/orderController.js';
import { protect, authorizeRoles } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/', protect, placeOrder);

router.get('/', protect, getUserOrders);

router.get('/merchant', protect, authorizeRoles('Merchant', 'Admin'), getMerchantOrders);

router.put('/:id/status', protect, updateOrderStatus);

export default router;