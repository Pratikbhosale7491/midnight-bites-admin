const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const pool = require('../config/database');

router.get('/', auth, async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];

    const [[totalOrders]] = await pool.execute(
      'SELECT COUNT(*) as count FROM orders WHERE DATE(created_at) = ?', [today]
    );

    const [[revenue]] = await pool.execute(
      'SELECT SUM(total_amount) as total FROM orders WHERE DATE(created_at) = ?', [today]
    );

    const [slotWise] = await pool.execute(
      'SELECT delivery_time, COUNT(*) as count FROM orders WHERE DATE(created_at) = ? GROUP BY delivery_time', [today]
    );

    const [recentOrders] = await pool.execute(
      'SELECT o.*, u.email, u.phone, u.hostel_block FROM orders o JOIN users u ON o.user_id = u.id ORDER BY o.created_at DESC LIMIT 5'
    );

    res.json({
      today: {
        orders: totalOrders.count,
        revenue: revenue.total || 0,
        slotWise
      },
      recentOrders
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch stats' });
  }
});

module.exports = router;