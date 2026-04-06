const express = require('express');
const mongoose = require('mongoose');
const Book = require('../models/Book');
const UserBookProgress = require('../models/UserBookProgress');

const router = express.Router();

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

    const result = books.map((book) => ({
      ...book.toObject(),
      averageRating: ratingMap[book._id.toString()] ?? null
    }));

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

    res.json({ ...book.toObject(), averageRating });
  } catch (err) {
    console.error('Get book error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

