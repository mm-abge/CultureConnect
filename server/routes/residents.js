const express = require('express');
const router = express.Router();
const { Resident, Area } = require('../models');
const { validate, residentSchema } = require('../middleware/validate');

// GET all residents
router.get('/', async (req, res) => {
  try {
    const residents = await Resident.findAll({
      include: [{ model: Area, as: 'area', attributes: ['id', 'name'] }],
      order: [['name', 'ASC']],
    });
    res.json({ success: true, data: residents });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET resident by id
router.get('/:id', async (req, res) => {
  try {
    const resident = await Resident.findByPk(req.params.id, {
      include: [{ model: Area, as: 'area', attributes: ['id', 'name'] }],
    });
    if (!resident) return res.status(404).json({ success: false, message: 'Resident not found' });
    res.json({ success: true, data: resident });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST create resident
router.post('/', validate(residentSchema), async (req, res) => {
  try {
    const area = await Area.findByPk(req.body.area_id);
    if (!area) return res.status(400).json({ success: false, message: 'Selected area does not exist' });

    const resident = await Resident.create(req.body);
    res.status(201).json({ success: true, data: resident, message: 'Resident registered successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT update resident
router.put('/:id', validate(residentSchema), async (req, res) => {
  try {
    const resident = await Resident.findByPk(req.params.id);
    if (!resident) return res.status(404).json({ success: false, message: 'Resident not found' });
    await resident.update(req.body);
    res.json({ success: true, data: resident, message: 'Resident updated successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE resident
router.delete('/:id', async (req, res) => {
  try {
    const resident = await Resident.findByPk(req.params.id);
    if (!resident) return res.status(404).json({ success: false, message: 'Resident not found' });
    await resident.destroy();
    res.json({ success: true, message: 'Resident deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
