const User = require('../models/user');

/** Creates the user on first request, otherwise refreshes email/name. */
async function upsertUser({ uid, email, name }) {
  return User.findOneAndUpdate(
    { uid },
    { $set: { email, displayName: name }, $setOnInsert: { uid } },
    { new: true, upsert: true }
  ).lean();
}

module.exports = { upsertUser };
