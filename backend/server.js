require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(express.json());

// Routes
const houseRoutes = require('./src/routes/house.routes');
const authRoutes = require('./src/routes/auth.routes');   // <-- add this

app.use('/api/houses', houseRoutes);
app.use('/api/auth', authRoutes);                         // <-- and this

// Test route
app.get('/', (req, res) => res.json({ ok: true }));

// Start server
const start = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const port = process.env.PORT || 4000;
    app.listen(port, () =>
      console.log(`API running on http://localhost:${port}`)
    );
  } catch (err) {
    console.error('Failed to start server', err);
  }
};

start();
