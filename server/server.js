// server/server.js
const dotenv = require('dotenv');
// Load env vars before anything else
dotenv.config();

const app = require('./app');
const connectDB = require('./config/db');
const seedDatabase = require('./utils/seedDatabase'); // <-- Import seed database utility

// Connect to Database and seed initial items
connectDB().then(async () => {
  await seedDatabase(); // <-- Seeds categories automatically if empty
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
