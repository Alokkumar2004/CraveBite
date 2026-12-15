// server/routes/orderRoutes.js
const express = require('express');
const router = express.Router();
const { 
  createOrder, 
  getMyOrders, 
  cancelOrder, 
  getAllOrders, 
  rateOrder 
} = require('../controllers/orderController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/', protect, createOrder);
router.get('/my-orders', protect, getMyOrders);

// Added: Route to fetch all orders for the admin dashboard (matches backendApi.get('/orders'))
router.get('/', protect, admin, getAllOrders);

router.patch('/:id/cancel', protect, cancelOrder);

// Added: Route to handle order ratings
router.patch('/:id/rate', protect, rateOrder);

module.exports = router;
