const mongoose = require('mongoose');

const UserBookProgressSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true }, // firebaseUID
    bookId: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
    status: {
      type: String,
      enum: ['reading', 'to-read', 'completed'],
      default: 'to-read'
    },
    currentPage: { type: Number, default: 0 },
    currentChapter: { type: Number, default: 0 },
    totalChapters: { type: Number, default: null },
    rating: { type: Number, min: 0, max: 5, default: null },
    dueDate: { type: Date },
    dueNote: { type: String },
    percentCompleted: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model('UserBookProgress', UserBookProgressSchema);

