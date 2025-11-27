const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true },   // <-- changed from passwordHash
  role: { type: String, default: 'user' }       // 'admin' | 'user'
}, {
  timestamps: true
});

module.exports = mongoose.model('User', UserSchema);
