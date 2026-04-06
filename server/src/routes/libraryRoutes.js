const express = require('express');
const mongoose = require('mongoose');
const User = require('../models/User');
const Book = require('../models/Book');
const UserBookProgress = require('../models/UserBookProgress');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authMiddleware);

const getOrCreateProgress = async (userId, bookId) => {
  let progress = await UserBookProgress.findOne({ userId, bookId });
  if (!progress) {
    const book = await Book.findById(bookId);
    progress = await UserBookProgress.create({
      userId,
      bookId,
      status: 'to-read',
      currentPage: 0,
      currentChapter: 0,
      totalChapters: book?.totalChapters ?? null,
      rating: null,
      percentCompleted: 0
    });
  }
  return progress;
};

// POST /api/library/add/:bookId
router.post('/add/:bookId', async (req, res) => {
  try {
    const userId = req.user.uid;
    const email = req.user.email;
    const bookId = req.params.bookId;

    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    // Ensure user exists in MongoDB
    let user = await User.findOne({ firebaseUID: userId });
    if (!user) {
      user = await User.create({
        firebaseUID: userId,
        email: email || ''
      });
    }

    // Prevent duplicate progress entries
    let progress = await UserBookProgress.findOne({ userId, bookId });
    if (!progress) {
      progress = await UserBookProgress.create({
        userId,
        bookId,
        status: 'to-read',
        currentPage: 0,
        currentChapter: 0,
        totalChapters: book?.totalChapters ?? null,
        rating: null,
        dueDate: null,
        dueNote: '',
        percentCompleted: 0
      });
    }

    res.status(201).json({ success: true, progress, user });
  } catch (err) {
    console.error('Add to library error:', err.message);
    res.status(500).json({ message: 'Server Error' });
  }
});

// GET /api/library
router.get('/', async (req, res) => {
  try {
    const userId = req.user.uid;
    const user = await User.findOne({ firebaseUID: userId });

    const items = await UserBookProgress.find({ userId }).populate('bookId');
    const favouritesSet = new Set((user?.favourites || []).map((id) => id.toString()));

    const result = items
      .filter((item) => Boolean(item.bookId))
      .map((item) => ({
        ...item.toObject(),
        book: item.bookId,
        isFavourite: favouritesSet.has(item.bookId._id.toString())
      }));

    res.json({ items: result, favourites: user?.favourites || [] });
  } catch (err) {
    console.error('Library route error:', err.message, err.stack);
    res.status(500).json({ message: 'Server error' });
  }
});

// PATCH /api/library/progress/:bookId
router.patch('/progress/:bookId', async (req, res) => {
  try {
    const userId = req.user.uid;
    const bookId = req.params.bookId;
    const { currentPage, currentChapter } = req.body;

    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    const progress = await getOrCreateProgress(userId, bookId);
    if (typeof currentPage === 'number') {
      progress.currentPage = currentPage;
      progress.percentCompleted =
        book.totalPages && currentPage >= 0
          ? Math.min(100, Math.max(0, (currentPage / book.totalPages) * 100))
          : progress.percentCompleted;
    }
    if (typeof currentChapter === 'number') {
      progress.currentChapter = currentChapter;
    }

    const totalPages = book.totalPages;
    const pageVal = typeof progress.currentPage === 'number' ? progress.currentPage : 0;
    const chapterVal =
      typeof progress.currentChapter === 'number' ? progress.currentChapter : 0;

    if (typeof totalPages === 'number' && totalPages > 0 && pageVal >= totalPages) {
      progress.status = 'completed';
      progress.currentPage = totalPages;
      progress.percentCompleted = 100;
    } else if (progress.status === 'to-read' && (pageVal > 0 || chapterVal > 0)) {
      progress.status = 'reading';
    }

    await progress.save();
    res.json(progress);
  } catch (err) {
    console.error('Update progress error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// PATCH /api/library/status/:bookId
router.patch('/status/:bookId', async (req, res) => {
  try {
    const userId = req.user.uid;
    const bookId = req.params.bookId;
    const { status } = req.body;

    if (!['reading', 'to-read', 'completed'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    const progress = await getOrCreateProgress(userId, bookId);
    progress.status = status;

    if (status === 'completed') {
      if (typeof book.totalPages === 'number' && book.totalPages > 0) {
        progress.currentPage = book.totalPages;
      }
      progress.percentCompleted = 100;
    }

    await progress.save();

    res.json(progress);
  } catch (err) {
    console.error('Update status error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// PATCH /api/library/rate/:bookId
router.patch('/rate/:bookId', async (req, res) => {
  try {
    const userId = req.user.uid;
    const bookId = req.params.bookId;
    const { rating } = req.body;

    if (
      !(
        rating === null ||
        (typeof rating === 'number' && rating >= 1 && rating <= 5)
      )
    ) {
      return res
        .status(400)
        .json({ message: 'Rating must be null or between 1 and 5' });
    }

    const progress = await getOrCreateProgress(userId, bookId);
    progress.rating = rating;
    await progress.save();

    const stats = await UserBookProgress.aggregate([
      {
        $match: {
          bookId: new mongoose.Types.ObjectId(bookId),
          rating: { $gte: 1, $lte: 5 }
        }
      },
      {
        $group: {
          _id: '$bookId',
          averageRating: { $avg: '$rating' },
          ratingsCount: { $sum: 1 }
        }
      }
    ]);

    const averageRating = stats.length ? stats[0].averageRating : 0;
    const ratingsCount = stats.length ? stats[0].ratingsCount : 0;
    await Book.findByIdAndUpdate(bookId, { averageRating, ratingsCount });

    res.json({ ...progress.toObject(), averageRating, ratingsCount });
  } catch (err) {
    console.error('Rate book error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// PATCH /api/library/favourite/:bookId
router.patch('/favourite/:bookId', async (req, res) => {
  try {
    const userId = req.user.uid;
    const bookId = req.params.bookId;

    const user = await User.findOne({ firebaseUID: userId });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const index = user.favourites.findIndex((id) => id.toString() === bookId);
    if (index >= 0) {
      user.favourites.splice(index, 1);
    } else {
      user.favourites.push(bookId);
    }

    await user.save();
    res.json({ favourites: user.favourites });
  } catch (err) {
    console.error('Toggle favourite error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// PATCH /api/library/due/:bookId
router.patch('/due/:bookId', async (req, res) => {
  try {
    const userId = req.user.uid;
    const bookId = req.params.bookId;
    const { dueDate, dueNote } = req.body;

    const progress = await getOrCreateProgress(userId, bookId);

    // Only update dueDate when a non-empty value is provided
    if (typeof dueDate !== 'undefined') {
      if (dueDate) {
        progress.dueDate = new Date(dueDate);
      }
      // If dueDate is empty string or null, keep existing value
    }

    if (typeof dueNote !== 'undefined') {
      progress.dueNote = dueNote || '';
    }

    await progress.save();

    res.json(progress);
  } catch (err) {
    console.error('Set due error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE /api/library/remove/:bookId
router.delete('/remove/:bookId', async (req, res) => {
  try {
    const userId = req.user.uid;
    const bookId = req.params.bookId;

    await UserBookProgress.findOneAndDelete({ userId, bookId });

    const user = await User.findOne({ firebaseUID: userId });
    if (user) {
      user.favourites = (user.favourites || []).filter(
        (id) => id.toString() !== bookId
      );
      await user.save();
    }

    res.json({ success: true });
  } catch (err) {
    console.error('Remove from library error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

