const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Listar todos os produtos com filtros
router.get('/', async (req, res) => {
  try {
    const { category, minPrice, maxPrice } = req.query;
    const filter = {};
    
    if (category) filter.category = category;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    
    const products = await Product.find(filter);
    res.send(products);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

// Detalhes de um produto
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).send({ error: 'Produto não encontrado' });
    res.send(product);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

module.exports = router;