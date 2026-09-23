// server/controllers/orderController.js
const Order = require('../models/Order');

const createOrder = async (req, res, next) => {
  try {
    const { items, totalAmount, deliveryDetails } = req.body;
    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'No order items' });
    }

    const order = await Order.create({
      user: req.user._id,
      items,
      totalAmount,
      deliveryDetails
    });

    res.status(201).json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (error) {
    next(error);
  }
};

const cancelOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order || order.user.toString() !== req.user._id.toString()) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    if (order.status !== 'Pending' && order.status !== 'Preparing') {
      return res.status(400).json({ success: false, message: 'Cannot cancel order at this stage' });
    }
    order.status = 'Cancelled';
    await order.save();
    res.json({ success: true, message: 'Order cancelled successfully' });
  } catch (error) {
    next(error);
  }
};

const getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({})
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (error) {
    next(error);
  }
};

const rateOrder = async (req, res, next) => {
  try {
    const { rating } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order || order.user.toString() !== req.user._id.toString()) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Strict check to prevent overwriting or rating a second time
    if (order.rating && order.rating > 0) {
      return res.status(400).json({ success: false, message: 'You have already rated this order' });
    }

    order.rating = rating;
    await order.save();

    res.json({ success: true, message: 'Rating submitted successfully', order });
  } catch (error) {
    next(error);
  }
};

module.exports = { createOrder, getMyOrders, cancelOrder, getAllOrders, rateOrder };