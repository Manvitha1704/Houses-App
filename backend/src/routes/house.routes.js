// backend/src/routes/house.routes.js
const express = require('express');
const router = express.Router();
const House = require('../models/house.model');
const auth = require('../middlewares/auth');   // <-- Add auth middleware

//-----------------------------------------------------
// PUBLIC ROUTES (no login required)
//-----------------------------------------------------

// GET /api/houses   (list houses)
router.get('/', async (req, res) => {
  try {
    const { q, page = 1, limit = 50 } = req.query;

    const filter = q
      ? {
          $or: [
            { name: new RegExp(q, 'i') },
            { location: new RegExp(q, 'i') }
          ]
        }
      : {};

    const houses = await House.find(filter)
      .limit(Number(limit))
      .skip((page - 1) * limit);

    res.json(houses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/houses/:id (single house)
router.get('/:id', async (req, res) => {
  try {
    const house = await House.findById(req.params.id);
    if (!house) return res.status(404).json({ message: 'Not found' });
    res.json(house);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//-----------------------------------------------------
// PROTECTED ROUTES (login required)
//-----------------------------------------------------

// POST /api/houses  (create)
router.post('/', auth, async (req, res) => {
  try {
    const h = new House(req.body);
    await h.save();
    res.status(201).json(h);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT /api/houses/:id (update)
router.put('/:id', auth, async (req, res) => {
  try {
    const updated = await House.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: 'Not found' });

    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE /api/houses/:id (delete)
router.delete('/:id', auth, async (req, res) => {
  try {
    const deleted = await House.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Not found' });

    res.json({ message: 'House deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
