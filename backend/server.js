require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(express.json());

// ROUTES
const houseRoutes = require('./src/routes/house.routes');
app.use('/api/houses', houseRoutes);
const authRoutes = require('./src/routes/auth.routes');
app.use('/api/auth', authRoutes);

// TEST ROUTE
app.get('/', (req, res) => res.json({ status: "Backend is running" }));

// START SERVER
async function start() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected ✔");

    const port = process.env.PORT || 4000;
    app.listen(port, () =>
      console.log(`Server running on http://localhost:${port}`)
    );
  } catch (err) {
    console.error("Server Error:", err);
  }
}

start();
