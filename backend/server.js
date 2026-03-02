const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(cors({
  origin: function(origin, callback) { callback(null, true); },
  credentials: true
}));
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'midnight-bites-admin' });
});

// Routes
app.use('/api/admin/auth', require('./src/routes/auth'));
app.use('/api/admin/orders', require('./src/routes/orders'));
app.use('/api/admin/menu', require('./src/routes/menu'));
app.use('/api/admin/stats', require('./src/routes/stats'));
app.use('/api/admin/users', require('./src/routes/users'));

app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🔐 Midnight Bites Admin running on port ${PORT}`);
});

module.exports = app;