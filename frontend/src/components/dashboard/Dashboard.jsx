import React, { useState, useEffect, useCallback } from 'react';
import api from '../../services/api';
import AgentCard from './AgentCard';
import AddAgentModal from './AddAgentModal';
import FileUpload from './FileUpload';
import { toast } from 'sonner';

const Dashboard = () => {
    const [agents, setAgents] = useState([]);
    const [distributedLists, setDistributedLists] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const fetchAgents = useCallback(async () => {
        try {
            const { data } = await api.get('/agents');
            setAgents(data);
        } catch (error) {
            toast.error('Failed to fetch agents.');
        }
    }, []);

    const fetchLists = useCallback(async () => {
        try {
            const { data } = await api.get('/lists');
            setDistributedLists(data);
        } catch (error) {
            toast.error('Failed to fetch distributed lists.');
        }
    }, []);
    
    useEffect(() => {
        fetchAgents();
        fetchLists();
    }, [fetchAgents, fetchLists]);
    
    const handleSuccess = () => {
        fetchAgents();
        fetchLists();
    }

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8 animate-fade-in">
            <h1 className="text-4xl font-bold mb-8 text-center text-white">Admin Dashboard</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                <div className="bg-gray-900 bg-opacity-50 backdrop-blur-md p-6 rounded-xl shadow-lg">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-2xl font-semibold text-white">Manage Agents ({agents.length})</h2>
                        <button onClick={() => setIsModalOpen(true)} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">Add Agent</button>
                    </div>
                    <p className="text-gray-400 mb-4">You can add up to 5 agents for task distribution.</p>
                </div>

                <div className="bg-gray-900 bg-opacity-50 backdrop-blur-md p-6 rounded-xl shadow-lg">
                    <h2 className="text-2xl font-semibold mb-4 text-white">Upload & Distribute Tasks</h2>
                    <FileUpload onUploadSuccess={handleSuccess} />
                </div>
            </div>
            
            <h2 className="text-3xl font-bold mb-6 text-center text-white">Distributed Tasks</h2>
            
            {distributedLists.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                    {distributedLists.map((list) => (
                        <AgentCard key={list.agentEmail} agentName={list.agentName} tasks={list.tasks} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-10 bg-gray-900 bg-opacity-50 backdrop-blur-md rounded-xl">
                    <p className="text-gray-400">No tasks have been distributed yet. Upload a list to begin.</p>
                </div>
            )}

            <AddAgentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onAgentAdded={fetchAgents} />
        </div>
    );
};

export default Dashboard;