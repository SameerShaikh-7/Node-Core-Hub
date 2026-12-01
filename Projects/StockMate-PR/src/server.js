const express = require('express');
require('dotenv').config();
const cors = require('cors');

require('./config/db.config');

const authRoutes = require('./routes/auth.route');
const productRoutes = require('./routes/product.route');

const app = express();
app.use(express.json());
app.use(cors());


// Health & API Info Route
app.get('/', (req, res) => {
  res.status(200).json({
    status: 'OK',
    service: 'StockMate — Inventory & Auth REST API',
    endpoints: {
      auth: '/api/auth',
      products: '/api/products',
    },
  });
});

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);

if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
