const express = require('express');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Game = require('../models/Game');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Create new order
router.post('/', authenticateToken, async (req, res) => {
  try {
    console.log('Creating new order with payload:', JSON.stringify(req.body, null, 2));
    console.log('User ID:', req.user.id);
    console.log('Auth Token:', req.headers.authorization);

    const { shippingAddress, billingAddress, paymentMethod, notes } = req.body;

    // Log all incoming data
    console.log('Order Data:', {
      shippingAddress,
      billingAddress,
      paymentMethod,
      notes,
      userId: req.user.id
    });

    // Validate required fields
    if (!shippingAddress || !billingAddress) {
      console.log('Missing address information:', { 
        hasShippingAddress: !!shippingAddress, 
        hasBillingAddress: !!billingAddress,
        shippingAddressFields: shippingAddress ? Object.keys(shippingAddress) : [],
        billingAddressFields: billingAddress ? Object.keys(billingAddress) : []
      });
      return res.status(400).json({ 
        message: 'Missing required address information',
        details: {
          shippingAddress: !shippingAddress,
          billingAddress: !billingAddress
        }
      });
    }

    // Get user's cart
    console.log('Fetching cart for user:', req.user.id);
    const cart = await Cart.findOne({ user: req.user.id })
      .populate('items.game');

    if (!cart) {
      console.log('Cart not found for user:', req.user.id);
      return res.status(400).json({ message: 'Cart not found. Please try refreshing the page.' });
    }

    console.log('Found cart:', JSON.stringify(cart, null, 2));

    if (!cart.items || cart.items.length === 0) {
      console.log('Cart is empty');
      return res.status(400).json({ message: 'Your cart is empty. Please add items before checking out.' });
    }

    // Validate all games in cart exist
    for (const item of cart.items) {
      if (!item.game) {
        return res.status(400).json({ 
          message: 'One or more games in your cart are no longer available',
          details: { invalidItemId: item._id }
        });
      }
    }

    // Prepare order items
    // Prepare order items (ensure numeric prices)
    const orderItems = cart.items.map(item => {
      const rawPrice = item.game && item.game.price !== undefined ? item.game.price : 0;
      const numericPrice = typeof rawPrice === 'string'
        ? parseFloat(rawPrice.replace(/[^0-9.-]+/g, '')) || 0
        : Number(rawPrice) || 0;

      return {
        game: item.game._id,
        name: item.game.name,
        price: numericPrice,
        quantity: Number(item.quantity) || 1
      };
    });

    // Calculate totals from sanitized orderItems
    const totalAmount = orderItems.reduce((sum, it) => sum + (it.price * it.quantity), 0);
    const totalItems = orderItems.reduce((sum, it) => sum + it.quantity, 0);

    // Create order
    console.log('Creating order with:', {
      userId: req.user.id,
      itemsCount: orderItems.length,
      totalAmount,
      totalItems,
      paymentMethod
    });

    // Normalize payment method to match model enum ('credit' | 'paypal')
    const pm = (paymentMethod && ['credit', 'paypal'].includes(paymentMethod)) ? paymentMethod : 'credit';

    const order = new Order({
      user: req.user.id,
      items: orderItems,
      totalAmount,
      totalItems,
      paymentMethod: pm,
      shippingAddress,
      billingAddress,
      notes
    });

    try {
      await order.save();
      console.log('Order saved successfully:', order._id);
    } catch (saveError) {
      console.error('Error saving order:', saveError);
      throw new Error(`Failed to save order: ${saveError.message}`);
    }

    // Clear cart after successful order
    cart.items = [];
    await cart.save();

    res.status(201).json({
      message: 'Order created successfully',
      order
    });
  } catch (error) {
    // Log error but send safe message to client
    console.error('Create order error:', error);
    res.status(500).json({ 
      message: 'Failed to create order. Please try again or contact support.' 
    });
  }
});

// Get user's orders
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;

    let query = { user: req.user.id };
    if (status) {
      query.status = status;
    }

    const orders = await Order.find(query)
      .populate('items.game', 'name cover genre')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Order.countDocuments(query);

    res.json({
      orders,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single order
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    const order = await Order.findOne({ 
      _id: id, 
      user: req.user.id 
    }).populate('items.game', 'name cover genre');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({ order });
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update order status (Admin only)
router.patch('/:id/status', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: 'Status is required' });
    }

    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const order = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    ).populate('items.game', 'name cover genre');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({
      message: 'Order status updated successfully',
      order
    });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update payment status (Admin only)
router.patch('/:id/payment-status', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { paymentStatus } = req.body;

    if (!paymentStatus) {
      return res.status(400).json({ message: 'Payment status is required' });
    }

    const validStatuses = ['pending', 'paid', 'failed', 'refunded'];
    if (!validStatuses.includes(paymentStatus)) {
      return res.status(400).json({ message: 'Invalid payment status' });
    }

    const order = await Order.findByIdAndUpdate(
      id,
      { paymentStatus },
      { new: true, runValidators: true }
    ).populate('items.game', 'name cover genre');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({
      message: 'Payment status updated successfully',
      order
    });
  } catch (error) {
    console.error('Update payment status error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Cancel order (User only)
router.patch('/:id/cancel', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    const order = await Order.findOne({ 
      _id: id, 
      user: req.user.id 
    });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.status === 'delivered') {
      return res.status(400).json({ message: 'Cannot cancel delivered order' });
    }

    if (order.status === 'cancelled') {
      return res.status(400).json({ message: 'Order is already cancelled' });
    }

    order.status = 'cancelled';
    await order.save();

    res.json({
      message: 'Order cancelled successfully',
      order
    });
  } catch (error) {
    console.error('Cancel order error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all orders (Admin only)
router.get('/admin/all', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { page = 1, limit = 20, status, paymentStatus } = req.query;

    let query = {};
    if (status) query.status = status;
    if (paymentStatus) query.paymentStatus = paymentStatus;

    const orders = await Order.find(query)
      .populate('user', 'name email')
      .populate('items.game', 'name cover genre')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Order.countDocuments(query);

    res.json({
      orders,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get all orders error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get order statistics (Admin only)
router.get('/admin/stats', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments();
    const pendingOrders = await Order.countDocuments({ status: 'pending' });
    const completedOrders = await Order.countDocuments({ status: 'delivered' });
    const totalRevenue = await Order.aggregate([
      { $match: { status: 'delivered' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);

    res.json({
      totalOrders,
      pendingOrders,
      completedOrders,
      totalRevenue: totalRevenue[0]?.total || 0
    });
  } catch (error) {
    console.error('Get order stats error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;


