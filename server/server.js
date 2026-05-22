require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { User, Quest, Fee, Food } = require('./models');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('✅ Connected to MongoDB FixNow Cluster'))
.catch(err => console.error('❌ MongoDB Connection Error:', err));

// --- API ROUTES ---

// 1. Get or Create active user (Mocking Auth)
app.get('/api/users/me', async (req, res) => {
  try {
    let user = await User.findOne(); // For MVP, just get the first user
    if (!user) {
      user = await User.create({ name: 'Player One' });
      // Create default quests for new user
      await Quest.insertMany([
        { userId: user._id, title: 'Defend the Village (40 Squats)', xpReward: 50 },
        { userId: user._id, title: 'Restore Mana (Drink 2L Water)', xpReward: 20 }
      ]);
    }
    
    // Fetch quests for this user
    const quests = await Quest.find({ userId: user._id });
    
    res.json({ user, quests });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. Update Onboarding (Coach & Goal)
app.post('/api/users/me/onboard', async (req, res) => {
  try {
    const { coach, goal } = req.body;
    const user = await User.findOneAndUpdate(
      {}, 
      { selectedCoach: coach, userGoal: goal },
      { new: true }
    );
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. Complete a Quest
app.post('/api/quests/:id/complete', async (req, res) => {
  try {
    const quest = await Quest.findById(req.params.id);
    if (!quest || quest.completed) return res.status(400).json({ message: 'Invalid quest' });

    quest.completed = true;
    await quest.save();

    // Update user XP
    const user = await User.findById(quest.userId);
    let newXp = user.xp + quest.xpReward;
    let newLevel = user.level;
    let newXpToNext = user.xpToNextLevel;

    if (newXp >= newXpToNext) {
      newLevel += 1;
      newXpToNext = Math.floor(newXpToNext * 1.5);
    }

    user.xp = newXp;
    user.level = newLevel;
    user.xpToNextLevel = newXpToNext;
    await user.save();

    res.json({ user, quest });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- ADMIN ROUTES ---

// Get all users
app.get('/api/admin/users', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all fees
app.get('/api/admin/fees', async (req, res) => {
  try {
    const fees = await Fee.find().populate('userId', 'name');
    res.json(fees);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get and Add Food
app.get('/api/admin/food', async (req, res) => {
  try {
    const foods = await Food.find();
    res.json(foods);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/admin/food', async (req, res) => {
  try {
    const food = await Food.create(req.body);
    res.json(food);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
