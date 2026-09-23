// server/routes/foodRoutes.js
const express = require('express');
const router = express.Router();
const { getFoods, getFoodById, addFood, deleteFood } = require('../controllers/foodController');
const { protect, admin } = require('../middleware/authMiddleware');

// Public routes
router.get('/', getFoods);
router.get('/:id', getFoodById); // <-- New route to fetch single items

// Admin protected routes
router.post('/', protect, admin, addFood);
router.delete('/:id', protect, admin, deleteFood);

module.exports = router;