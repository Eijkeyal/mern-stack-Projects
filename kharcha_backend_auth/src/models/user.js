const mongoose = require('mongoose');

// One document per Firebase user. `uid` is the Firebase UID, the join key for
// every other collection (receipts, budgets...): store it as `userId` there.
const userSchema = new mongoose.Schema(
  {
    uid: { type: String, required: true, unique: true, index: true },
    email: { type: String, default: null },
    displayName: { type: String, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.models.User || mongoose.model('User', userSchema);
