const express = require('express');
const router = express.Router();
const sequelize = require('../config/database');

// GET leaderboard — custom SQL query ranking products by Yes votes
router.get('/', async (req, res) => {
  try {
    const [results] = await sequelize.query(`
      SELECT 
        p.id,
        p.name,
        p.price,
        p.category,
        s.name AS sme_name,
        COUNT(CASE WHEN v.value = 'Yes' THEN 1 END) AS yes_votes,
        COUNT(CASE WHEN v.value = 'No' THEN 1 END) AS no_votes,
        COUNT(v.id) AS total_votes,
        ROUND(
          COUNT(CASE WHEN v.value = 'Yes' THEN 1 END) * 100.0 / NULLIF(COUNT(v.id), 0), 1
        ) AS approval_rate
      FROM products p
      LEFT JOIN votes v ON p.id = v.product_id
      LEFT JOIN smes s ON p.sme_id = s.id
      GROUP BY p.id, p.name, p.price, p.category, s.name
      ORDER BY yes_votes DESC, approval_rate DESC
    `);

    res.json({ success: true, data: results });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
