// backend/server.js
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());

// Dummy data
const internData = {
  name: "Jane Doe",
  referralCode: "janedoe2025",
  amountRaised: 1520
};

const leaderboard = [
  { name: "Jane Doe", amountRaised: 1520 },
  { name: "John Smith", amountRaised: 1340 },
  { name: "Alice Brown", amountRaised: 1200 }
];

// API Endpoint: Dashboard Data
app.get('/api/intern', (req, res) => {
  res.json(internData);
});

// API Endpoint: Leaderboard (Optional/Bonus)
app.get('/api/leaderboard', (req, res) => {
  res.json(leaderboard);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
