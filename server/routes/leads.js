const express = require('express');
const rateLimit = require('express-rate-limit');
const { saveLead, markEmailSent } = require('../lib/leads');

const router = express.Router();
const leadLimiter = rateLimit({ windowMs: 60 * 60 * 1000, max: 20 });

// POST /api/leads — enregistre une demande du formulaire
router.post('/', leadLimiter, async (req, res) => {
  const id = await saveLead(req.body);
  if (!id) return res.status(400).json({ message: 'Demande incomplète' });
  res.status(201).json({ id });
});

// POST /api/leads/:id/email — l'email de cette demande est bien parti
router.post('/:id/email', async (req, res) => {
  await markEmailSent(req.params.id);
  res.sendStatus(204);
});

module.exports = router;
