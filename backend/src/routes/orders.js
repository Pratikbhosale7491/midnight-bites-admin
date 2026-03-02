const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const pool = require('../config/database');
const { Parser } = require('json2csv');

// Get all orders with filters
router.get('/', auth, async (req, res) => {
  try {
    const { date, slot, status } = req.query;
    
    let query = `
      SELECT 
        o.id,
        o.order_id,
        o.items,
        o.delivery_time,
        o.payment_method,
        o.total_amount,
        o.status,
        o.created_at,
        u.email,
        u.phone,
        u.hostel_block
      FROM orders o 
      JOIN users u ON o.user_id = u.id
      WHERE 1=1
    `;
    const params = [];

    if (date) {
      query += ' AND DATE(o.created_at) = ?';
      params.push(date);
    }
    if (slot) {
      query += ' AND o.delivery_time = ?';
      params.push(slot);
    }
    if (status) {
      query += ' AND o.status = ?';
      params.push(status);
    }

    query += ' ORDER BY o.created_at DESC';

    const [orders] = await pool.execute(query, params);
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch orders' });
  }
});

// Download CSV
router.get('/export-csv', auth, async (req, res) => {
  try {
    const { date } = req.query;
    const today = date || new Date().toISOString().split('T')[0];

    const [orders] = await pool.execute(`
      SELECT 
        o.order_id as "Order ID",
        u.email as "Email",
        u.phone as "Phone",
        u.hostel_block as "Hostel Block",
        o.delivery_time as "Delivery Time",
        o.payment_method as "Payment Method",
        o.total_amount as "Total Amount",
        o.status as "Status",
        o.created_at as "Order Time",
        o.items as "Items"
      FROM orders o 
      JOIN users u ON o.user_id = u.id
      WHERE DATE(o.created_at) = ?
      ORDER BY o.delivery_time, o.created_at
    `, [today]);

    if (orders.length === 0) {
      return res.status(404).json({ message: 'No orders found for this date' });
    }

    const parser = new Parser();
    const csv = parser.parse(orders);

    res.header('Content-Type', 'text/csv');
    res.attachment(`midnight-bites-orders-${today}.csv`);
    res.send(csv);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to export CSV' });
  }
});

// Update order status
router.patch('/:orderId/status', auth, async (req, res) => {
  const { orderId } = req.params;
  const { status } = req.body;

  const validStatuses = ['confirmed', 'preparing', 'delivered', 'cancelled'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ message: 'Invalid status' });
  }

  try {
    await pool.execute(
      'UPDATE orders SET status = ? WHERE order_id = ?',
      [status, orderId]
    );
    res.json({ message: 'Order status updated!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to update status' });
  }
});

module.exports = router;