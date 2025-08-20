import express from 'express';
import { addAgent, getAllAgents } from '../controllers/agentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').post(protect, addAgent).get(protect, getAllAgents);

export default router;