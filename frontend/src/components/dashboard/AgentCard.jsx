import React from 'react';

const AgentCard = ({ agentName, tasks }) => {
    return (
        <div className="bg-gray-800 bg-opacity-60 backdrop-blur-sm p-4 rounded-lg shadow-md hover:shadow-indigo-500/50 transition-shadow duration-300">
            <h3 className="text-xl font-bold text-indigo-400 mb-3">{agentName}</h3>
            <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
                {tasks.map(task => (
                    <div key={task._id} className="bg-gray-700 p-3 rounded-md">
                        <p className="font-semibold text-white">{task.firstName}</p>
                        <p className="text-sm text-gray-300">{task.phone}</p>
                        {task.notes && <p className="text-xs text-gray-400 mt-1">Notes: {task.notes}</p>}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AgentCard;