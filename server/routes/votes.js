const express = require('express');
const router = express.Router();
const { Vote, Resident, Product } = require('../models');
const { validate, voteSchema } = require('../middleware/validate');

// GET all votes
router.get('/', async (req, res) => {
  try {
    const votes = await Vote.findAll({
      include: [
        { model: Resident, as: 'resident', attributes: ['id', 'name'] },
        { model: Product, as: 'product', attributes: ['id', 'name'] },
      ],
    });
    res.json({ success: true, data: votes });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET votes by resident
router.get('/resident/:residentId', async (req, res) => {
  try {
    const votes = await Vote.findAll({
      where: { resident_id: req.params.residentId },
      include: [{ model: Product, as: 'product', attributes: ['id', 'name', 'category', 'price'] }],
    });
    res.json({ success: true, data: votes });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST cast a vote (or update existing)
router.post('/', validate(voteSchema), async (req, res) => {
  try {
    const { resident_id, product_id, value } = req.body;

    // Verify resident & product exist
    const resident = await Resident.findByPk(resident_id);
    if (!resident) return res.status(400).json({ success: false, message: 'Resident not found' });
    const product = await Product.findByPk(product_id);
    if (!product) return res.status(400).json({ success: false, message: 'Product not found' });

    // Upsert: update if already voted, create otherwise
    const [vote, created] = await Vote.findOrCreate({
      where: { resident_id, product_id },
      defaults: { value },
    });

    if (!created) {
      await vote.update({ value });
      return res.json({ success: true, data: vote, message: 'Vote updated successfully' });
    }

    res.status(201).json({ success: true, data: vote, message: 'Vote cast successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE vote
router.delete('/:id', async (req, res) => {
  try {
    const vote = await Vote.findByPk(req.params.id);
    if (!vote) return res.status(404).json({ success: false, message: 'Vote not found' });
    await vote.destroy();
    res.json({ success: true, message: 'Vote deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
