const express = require('express');
const router = express.Router();
const { SME, Product } = require('../models');
const { validate, smeSchema } = require('../middleware/validate');

// GET all SMEs
router.get('/', async (req, res) => {
  try {
    const smes = await SME.findAll({
      include: [{ model: Product, as: 'products' }],
      order: [['name', 'ASC']],
    });
    res.json({ success: true, data: smes });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET SME by id
router.get('/:id', async (req, res) => {
  try {
    const sme = await SME.findByPk(req.params.id, {
      include: [{ model: Product, as: 'products' }],
    });
    if (!sme) return res.status(404).json({ success: false, message: 'SME not found' });
    res.json({ success: true, data: sme });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST create SME
router.post('/', validate(smeSchema), async (req, res) => {
  try {
    const sme = await SME.create(req.body);
    res.status(201).json({ success: true, data: sme, message: 'SME created successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT update SME
router.put('/:id', validate(smeSchema), async (req, res) => {
  try {
    const sme = await SME.findByPk(req.params.id);
    if (!sme) return res.status(404).json({ success: false, message: 'SME not found' });
    await sme.update(req.body);
    res.json({ success: true, data: sme, message: 'SME updated successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE SME
router.delete('/:id', async (req, res) => {
  try {
    const sme = await SME.findByPk(req.params.id);
    if (!sme) return res.status(404).json({ success: false, message: 'SME not found' });
    await sme.destroy();
    res.json({ success: true, message: 'SME deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
