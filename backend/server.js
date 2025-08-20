import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB, { createDefaultAdmin } from './config/db.js';
import adminRoutes from './routes/adminRoutes.js';
import agentRoutes from './routes/agentRoutes.js';
import listRoutes from './routes/listRoutes.js';

// Configuration
dotenv.config();
connectDB().then(createDefaultAdmin); // Connect to DB and ensure admin exists

const app = express();

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.get('/', (req, res) => res.send('API is running...'));
app.use('/api/admin', adminRoutes);
app.use('/api/agents', agentRoutes);
app.use('/api/lists', listRoutes);

// Server Initialization
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));