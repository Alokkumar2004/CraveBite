// server/server.js
const dotenv = require('dotenv');
// Load env vars before anything else
dotenv.config();

const app = require('./app');
const connectDB = require('./config/db');
const seedDatabase = require('./utils/seedDatabase'); // <-- Import seed database utility

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    await seedDatabase();
    app.listen(PORT, () => {
      console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
    });
  } catch (error) {
    console.error('Server startup failed:', error);
    process.exit(1);
  }
};

startServer();
