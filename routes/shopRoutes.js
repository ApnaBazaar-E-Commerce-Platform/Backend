import express from 'express';
import { createShop } from '../controllers/shopController.js';
import { protect, authorizeRoles } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/', protect, authorizeRoles('Merchant', 'Admin'), createShop);

export default router;