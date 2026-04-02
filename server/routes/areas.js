const express = require('express');
const router = express.Router();
const { Area } = require('../models');
const { validate, areaSchema } = require('../middleware/validate');

// GET all areas
router.get('/', async (req, res) => {
  try {
    const areas = await Area.findAll({ order: [['name', 'ASC']] });
    res.json({ success: true, data: areas });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET area by id
router.get('/:id', async (req, res) => {
  try {
    const area = await Area.findByPk(req.params.id);
    if (!area) return res.status(404).json({ success: false, message: 'Area not found' });
    res.json({ success: true, data: area });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST create area
router.post('/', validate(areaSchema), async (req, res) => {
  try {
    const area = await Area.create(req.body);
    res.status(201).json({ success: true, data: area, message: 'Area created successfully' });
  } catch (err) {
    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ success: false, message: 'An area with this name already exists' });
    }
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT update area
router.put('/:id', validate(areaSchema), async (req, res) => {
  try {
    const area = await Area.findByPk(req.params.id);
    if (!area) return res.status(404).json({ success: false, message: 'Area not found' });
    await area.update(req.body);
    res.json({ success: true, data: area, message: 'Area updated successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE area
router.delete('/:id', async (req, res) => {
  try {
    const area = await Area.findByPk(req.params.id);
    if (!area) return res.status(404).json({ success: false, message: 'Area not found' });
    await area.destroy();
    res.json({ success: true, message: 'Area deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
