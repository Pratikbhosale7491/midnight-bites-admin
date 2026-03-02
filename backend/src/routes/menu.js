const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const pool = require('../config/database');

// Get all menu items
router.get('/', auth, async (req, res) => {
  try {
    const [items] = await pool.execute('SELECT * FROM menu_items ORDER BY category, name');
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch menu' });
  }
});

// Toggle availability
router.patch('/:id/toggle', auth, async (req, res) => {
  try {
    await pool.execute(
      'UPDATE menu_items SET is_available = NOT is_available WHERE id = ?',
      [req.params.id]
    );
    res.json({ message: 'Menu item updated!' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update item' });
  }
});

// Update price
router.patch('/:id/price', auth, async (req, res) => {
  const { price } = req.body;
  try {
    await pool.execute(
      'UPDATE menu_items SET price = ? WHERE id = ?',
      [price, req.params.id]
    );
    res.json({ message: 'Price updated!' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update price' });
  }
});

// Add new item
router.post('/', auth, async (req, res) => {
  const { name, description, price, category, image_url } = req.body;
  try {
    const [result] = await pool.execute(
      'INSERT INTO menu_items (name, description, price, category, image_url) VALUES (?, ?, ?, ?, ?)',
      [name, description, price, category, image_url]
    );
    res.status(201).json({ message: 'Item added!', id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: 'Failed to add item' });
  }
});

module.exports = router;