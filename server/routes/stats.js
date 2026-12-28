const express = require('express');
const { recordEvent } = require('../lib/stats');

const router = express.Router();

// POST /api/stats — +1 sur un compteur (visite, appel, devis…)
router.post('/', async (req, res) => {
  const ok = await recordEvent(req.body, req.get('user-agent'));
  res.sendStatus(ok ? 204 : 400);
});

module.exports = router;
