import express from 'express';
import { createProduct, searchProducts } from '../controllers/productController.js';
import { protect, authorizeRoles } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', searchProducts);

router.post('/', protect, authorizeRoles('Merchant', 'Admin'), createProduct);

export default router;