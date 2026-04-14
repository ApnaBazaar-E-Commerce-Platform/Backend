// backend/routes/orderRoutes.js
import express from "express";
import { protect, admin } from "../middleware/authMiddleware.js";
import { placeOrder, getMyOrders, getAllOrders } from "../controllers/orderControllers.js";

const router = express.Router();

// User routes
router.post("/", protect, placeOrder);
router.get("/my", protect, getMyOrders);

// Admin route
router.get("/", protect, admin, getAllOrders);

export default router;