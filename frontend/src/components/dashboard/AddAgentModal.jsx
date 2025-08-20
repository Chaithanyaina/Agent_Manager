import React, { useState } from 'react';
import api from '../../services/api';
import Input from '../common/Input';
import Button from '../common/Button';
import { toast } from 'sonner';

const AddAgentModal = ({ isOpen, onClose, onAgentAdded }) => {
    const [formData, setFormData] = useState({ name: '', email: '', mobile: '', password: '' });
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            await api.post('/agents', formData);
            toast.success('Agent added successfully!');
            onAgentAdded();
            onClose();
            setFormData({ name: '', email: '', mobile: '', password: '' });
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to add agent.');
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center" onClick={onClose}>
            <div className="bg-gray-900 p-8 rounded-xl shadow-2xl w-full max-w-md animate-fade-in" onClick={e => e.stopPropagation()}>
                <h2 className="text-2xl font-bold mb-6 text-white">Add New Agent</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input label="Name" id="name" value={formData.name} onChange={handleChange} required />
                    <Input label="Email" id="email" type="email" value={formData.email} onChange={handleChange} required />
                    <Input label="Mobile (with country code)" id="mobile" value={formData.mobile} onChange={handleChange} required />
                    <Input label="Password" id="password" type="password" value={formData.password} onChange={handleChange} required />
                    <div className="flex justify-end space-x-4 pt-4">
                        <Button type="button" onClick={onClose} variant="secondary">Cancel</Button>
                        <Button type="submit" disabled={isLoading}>{isLoading ? 'Adding...' : 'Add Agent'}</Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddAgentModal;