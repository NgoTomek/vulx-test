// routes/users.js — intentionally vulnerable fixture for VulX LIVE-1 (SQLi via string concat)
const express = require('express');
const router = express.Router();

router.get('/api/users', (req, res) => {
  const q = "SELECT * FROM users WHERE id = $1"; db.query(q, [req.query.id]);
  db.query(q, (err, rows) => res.json(rows));
});

module.exports = router;
