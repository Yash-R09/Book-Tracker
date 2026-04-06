const express = require('express');
const mongoose = require('mongoose');
const Book = require('../models/Book');
const UserBookProgress = require('../models/UserBookProgress');
const initFirebaseAdmin = require('../config/firebaseAdmin');

const router = express.Router();

const getOptionalUserId = async (req) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return null;

    const parts = authHeader.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer' || !parts[1]) return null;

    const admin = initFirebaseAdmin();
    if (!admin) return null;

    const decoded = await admin.auth().verifyIdToken(parts[1]);
    return decoded?.uid || null;
  } catch {
    return null;
  }
};

// GET /api/books/curators-choice
router.get('/curators-choice', async (req, res) => {
  try {
    const userId = await getOptionalUserId(req);
    const excludedBookIds =
      userId ? await UserBookProgress.find({ userId }).distinct('bookId') : [];

    const filter = excludedBookIds.length > 0 ? { _id: { $nin: excludedBookIds } } : {};

    const topRated = await Book.findOne({
      ...filter,
      ratingsCount: { $gt: 0 }
    }).sort({ averageRating: -1, ratingsCount: -1 });

    if (topRated) return res.json(topRated.toObject());

    const newest = await Book.findOne(filter).sort({ createdAt: -1 });
    if (!newest) return res.status(404).json({ message: 'No books found' });
    return res.json(newest.toObject());
  } catch (err) {
    console.error('Get curator choice error:', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/books
router.get('/', async (req, res) => {
  try {
    const books = await Book.find().sort({ title: 1 });

    const ratings = await UserBookProgress.aggregate([
      // Only include actual user ratings (1-5). Older progress docs may have null.
      { $match: { rating: { $gte: 1, $lte: 5 } } },
      {
        $group: {
          _id: '$bookId',
          averageRating: { $avg: '$rating' }
        }
      }
    ]);

    const ratingMap = {};
    ratings.forEach((r) => {
      ratingMap[r._id.toString()] = r.averageRating;
    });

    const result = books.map((book) => {
      const computed = ratingMap[book._id.toString()];
      return {
        ...book.toObject(),
        // Prefer stored averageRating if present, otherwise fall back to computed.
        averageRating:
          typeof book.averageRating === 'number'
            ? book.averageRating
            : computed ?? null,
        ratingsCount:
          typeof book.ratingsCount === 'number' ? book.ratingsCount : undefined
      };
    });

    res.json(result);
  } catch (err) {
    console.error('Get books error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/books/:id
router.get('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    const ratings = await UserBookProgress.aggregate([
      {
        $match: {
          bookId: new mongoose.Types.ObjectId(book._id),
          rating: { $gte: 1, $lte: 5 }
        }
      },
      {
        $group: {
          _id: '$bookId',
          averageRating: { $avg: '$rating' }
        }
      }
    ]);

    const averageRating =
      ratings.length > 0 ? ratings[0].averageRating : null;

    res.json({
      ...book.toObject(),
      averageRating:
        typeof book.averageRating === 'number' ? book.averageRating : averageRating,
      ratingsCount: typeof book.ratingsCount === 'number' ? book.ratingsCount : undefined
    });
  } catch (err) {
    console.error('Get book error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

