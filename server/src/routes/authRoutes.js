const express = require('express');
const User = require('../models/User');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// POST /api/users/register
router.post('/register', authMiddleware, async (req, res) => {
  try {
    const { uid, email } = req.user;

    const resolvedEmail = email || req.body.email;
    if (!resolvedEmail) {
      return res.status(400).json({ message: 'Email is required' });
    }

    // Idempotent registration (avoid duplicate key races from concurrent calls).
    const user = await User.findOneAndUpdate(
      { firebaseUID: uid },
      { $set: { email: resolvedEmail } },
      { new: true, upsert: true }
    );

    res.status(201).json(user);
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/users/me
router.get('/me', authMiddleware, async (req, res) => {
  try {
    const { uid } = req.user;
    const user = await User.findOne({ firebaseUID: uid }).populate('favourites');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (err) {
    console.error('Get me error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

