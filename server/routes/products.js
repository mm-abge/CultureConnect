const express = require('express');
const router = express.Router();
const { Op } = require('sequelize');
const { Product, SME, Vote } = require('../models');
const { validate, productSchema } = require('../middleware/validate');

// GET all products with filtering
router.get('/', async (req, res) => {
  try {
    const { category, maxPrice } = req.query;
    const where = {};

    if (category) {
      where.category = category;
    }
    if (maxPrice) {
      where.price = { [Op.lte]: parseFloat(maxPrice) };
    }

    const products = await Product.findAll({
      where,
      include: [{ model: SME, as: 'sme', attributes: ['id', 'name'] }],
      order: [['name', 'ASC']],
    });
    res.json({ success: true, data: products });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET distinct categories
router.get('/categories', async (req, res) => {
  try {
    const categories = await Product.findAll({
      attributes: [[require('sequelize').fn('DISTINCT', require('sequelize').col('category')), 'category']],
      order: [['category', 'ASC']],
    });
    res.json({ success: true, data: categories.map((c) => c.category) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET product by id
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id, {
      include: [{ model: SME, as: 'sme', attributes: ['id', 'name'] }],
    });
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.json({ success: true, data: product });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST create product (uniqueness check per SME)
router.post('/', validate(productSchema), async (req, res) => {
  try {
    // Check uniqueness: same name under the same SME
    const existing = await Product.findOne({
      where: { sme_id: req.body.sme_id, name: req.body.name },
    });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'This SME already has a product with this name. Each product must be unique per SME.',
      });
    }
    const product = await Product.create(req.body);
    res.status(201).json({ success: true, data: product, message: 'Product created successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT update product
router.put('/:id', validate(productSchema), async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

    // Check uniqueness if name changed
    if (req.body.name !== product.name || req.body.sme_id !== product.sme_id) {
      const existing = await Product.findOne({
        where: { sme_id: req.body.sme_id, name: req.body.name, id: { [Op.ne]: product.id } },
      });
      if (existing) {
        return res.status(409).json({
          success: false,
          message: 'This SME already has a product with this name.',
        });
      }
    }

    await product.update(req.body);
    res.json({ success: true, data: product, message: 'Product updated successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE product
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    await product.destroy();
    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
