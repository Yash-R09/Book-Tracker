const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema(
  {
    firebaseUID: { type: String, required: true, unique: true },
    email: { type: String, required: true },
    favourites: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Book' }]
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', UserSchema);

