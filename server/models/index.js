const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, default: 'Player One' },
  level: { type: Number, default: 1 },
  xp: { type: Number, default: 0 },
  xpToNextLevel: { type: Number, default: 100 },
  streak: { type: Number, default: 0 },
  mana: { type: Number, default: 100 },
  selectedCoach: { type: Object, default: null }, // Stores the coach object
  userGoal: { type: String, default: '' },
  status: { type: String, default: 'Active' }
}, { timestamps: true });

const QuestSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  title: String,
  xpReward: Number,
  completed: { type: Boolean, default: false }
}, { timestamps: true });

const FeeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  amount: Number,
  status: { type: String, enum: ['Paid', 'Overdue'], default: 'Paid' },
  date: { type: Date, default: Date.now }
}, { timestamps: true });

const FoodSchema = new mongoose.Schema({
  name: String,
  calories: Number,
  protein: Number
}, { timestamps: true });

module.exports = {
  User: mongoose.model('User', UserSchema),
  Quest: mongoose.model('Quest', QuestSchema),
  Fee: mongoose.model('Fee', FeeSchema),
  Food: mongoose.model('Food', FoodSchema)
};
