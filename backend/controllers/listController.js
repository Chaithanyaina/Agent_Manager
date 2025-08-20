import csv from 'csv-parser';
import { Readable } from 'stream';
import xlsx from 'xlsx';
import Agent from '../models/Agent.js';
import Task from '../models/Task.js';

export const uploadAndDistribute = async (req, res) => {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded.' });

    try {
        const agents = await Agent.find({}).limit(5);
        if (agents.length === 0) {
            return res.status(400).json({ message: 'No agents available. Please add agents first.' });
        }
        if (agents.length < 5) {
             console.warn(`Warning: Found only ${agents.length} agents. Distributing among them.`);
        }
        
        await Task.deleteMany({}); // Clear previous tasks

        const tasks = [];
        const buffer = req.file.buffer;
        
        // Parse based on file type
        if (req.file.mimetype === 'text/csv') {
            const readableStream = Readable.from(buffer.toString('utf8'));
            readableStream.pipe(csv())
                .on('data', (row) => tasks.push({
                    firstName: row.FirstName,
                    phone: row.Phone,
                    notes: row.Notes
                }))
                .on('end', () => processDistribution(tasks, agents, res));
        } else if (['application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'].includes(req.file.mimetype)) {
            const workbook = xlsx.read(buffer, { type: 'buffer' });
            const sheetName = workbook.SheetNames[0];
            const sheet = workbook.Sheets[sheetName];
            const jsonData = xlsx.utils.sheet_to_json(sheet);
            jsonData.forEach(row => tasks.push({
                firstName: row.FirstName,
                phone: row.Phone,
                notes: row.Notes
            }));
            processDistribution(tasks, agents, res);
        } else {
            return res.status(400).json({ message: 'Unsupported file format.' });
        }

    } catch (error) {
        console.error('Distribution Error:', error);
        res.status(500).json({ message: 'Error processing file.' });
    }
};

const processDistribution = async (tasks, agents, res) => {
    if(tasks.some(t => !t.firstName || !t.phone)) {
        return res.status(400).json({ message: 'CSV/XLSX format is incorrect. Please ensure "FirstName" and "Phone" columns exist.' });
    }

    const tasksToInsert = [];
    tasks.forEach((task, index) => {
        const agentIndex = index % agents.length;
        tasksToInsert.push({ ...task, agentId: agents[agentIndex]._id });
    });

    if (tasksToInsert.length > 0) {
        await Task.insertMany(tasksToInsert);
    }
    
    res.status(200).json({ message: `Successfully distributed ${tasks.length} tasks to ${agents.length} agents.` });
};


export const getDistributedLists = async (req, res) => {
    try {
        const distributedLists = await Task.aggregate([
            {
                $group: {
                    _id: '$agentId',
                    tasks: { $push: '$$ROOT' }
                }
            },
            {
                $lookup: {
                    from: 'agents',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'agentDetails'
                }
            },
            {
                $unwind: '$agentDetails'
            },
            {
                $project: {
                    agentName: '$agentDetails.name',
                    agentEmail: '$agentDetails.email',
                    tasks: 1,
                    _id: 0
                }
            }
        ]);
        res.json(distributedLists);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};