import bcrypt from 'bcryptjs';
import Agent from '../models/Agent.js';

export const addAgent = async (req, res) => {
    const { name, email, mobile, password } = req.body;
    try {
        const agentExists = await Agent.findOne({ email });
        if (agentExists) return res.status(400).json({ message: 'Agent already exists' });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const agent = await Agent.create({ name, email, mobile, password: hashedPassword });
        res.status(201).json({
            _id: agent._id,
            name: agent.name,
            email: agent.email,
            mobile: agent.mobile,
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

export const getAllAgents = async (req, res) => {
    try {
        const agents = await Agent.find({}).select('-password');
        res.json(agents);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};