const express = require('express');
const productRoutes = require('./routes/productRoutes');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'API de produtos' });
});

app.use('/products', productRoutes);

module.exports = app;
