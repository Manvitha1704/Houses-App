// backend/src/routes/auth.routes.js

const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const u = new User(req.body);
    await u.save();
    res.status(201).json({ message: 'User registered' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const u = await User.findOne({
      username: req.body.username,
      password: req.body.password
    });

    if (!u) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: u._id, username: u.username }, process.env.JWT_SECRET);

    res.json({ token, username: u.username });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
