const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const pool = require('../config/database');

router.get('/', auth, async (req, res) => {
  try {
    const [users] = await pool.execute(
      'SELECT id, email, phone, hostel_block, created_at FROM users ORDER BY created_at DESC'
    );
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch users' });
  }
});

module.exports = router;