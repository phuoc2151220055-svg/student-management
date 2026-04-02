const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const connectDB = async () => {
  try {
    const mongoUser = process.env.MONGO_USERNAME || 'admin';
    const mongoPassword = process.env.MONGO_PASSWORD || 'password';
    const mongoHost = process.env.DB_HOST || 'mongodb://localhost:27017';
    const mongoDBName = process.env.DB_NAME || 'studentdb';
    
    // Construct connection string with authentication
    const connectionString = mongoHost.includes('mongodb://') 
      ? `mongodb://${mongoUser}:${mongoPassword}@${mongoHost.replace('mongodb://', '')}/${mongoDBName}?authSource=admin`
      : `${mongoHost}/${mongoDBName}`;
    
    await mongoose.connect(connectionString, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ MongoDB connected successfully');
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  }
};

// Routes
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/about', (req, res) => {
  res.json({
    name: process.env.STUDENT_NAME || 'Student',
    studentId: process.env.STUDENT_ID || '20210001',
    class: process.env.STUDENT_CLASS || 'CNTT-K65',
    appName: process.env.APP_NAME || 'Student Management System',
  });
});

// Student Routes
app.use('/api/students', require('./routes/students'));

// Start server
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
};

startServer();

module.exports = app;
