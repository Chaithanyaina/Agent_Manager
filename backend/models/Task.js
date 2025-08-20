import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
    agentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Agent', required: true },
    firstName: { type: String, required: true },
    phone: { type: String, required: true },
    notes: { type: String },
}, { timestamps: true });

const Task = mongoose.model('Task', taskSchema);
export default Task;