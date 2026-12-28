const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');
const { adminPassword } = require('../lib/admin');
const protect = require('../middleware/protect');

const router = express.Router();

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email et mot de passe requis' });
  }

  const user = await db.get('SELECT * FROM users WHERE email = ?', email.toLowerCase().trim());
  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({
      message: adminPassword()
        ? 'Email ou mot de passe incorrect'
        : 'Email ou mot de passe incorrect. Pour choisir un mot de passe, ajoutez ADMIN_PASSWORD dans les variables du site chez Hostinger, puis redémarrez-le.',
    });
  }

  const token = signToken(user.id);
  res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
});

router.get('/me', protect, (req, res) => {
  res.json({ user: { id: req.user.id, email: req.user.email, name: req.user.name } });
});

module.exports = router;
