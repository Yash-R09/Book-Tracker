const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    author: { type: String, required: true },
    isbn: { type: String, required: true },
    genre: { type: String, required: true },
    coverImage: { type: String, required: true },
    description: { type: String, required: true },
    summary: { type: String },
    category: {
      type: String,
      enum: ['technical', 'novel'],
      required: true
    },
    totalPages: { type: Number, required: true },
    totalChapters: { type: Number, required: true },
    averageRating: { type: Number, default: 0 },
    ratingsCount: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Book', BookSchema);

