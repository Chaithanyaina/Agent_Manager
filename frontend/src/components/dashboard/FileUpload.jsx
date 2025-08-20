import React, { useState } from 'react';
import api from '../../services/api';
import { toast } from 'sonner';

const FileUpload = ({ onUploadSuccess }) => {
    const [file, setFile] = useState(null);
    const [isUploading, setIsUploading] = useState(false);

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleUpload = async () => {
        if (!file) {
            toast.warning('Please select a file first.');
            return;
        }
        setIsUploading(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            const { data } = await api.post('/lists/upload', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            toast.success(data.message);
            onUploadSuccess();
        } catch (error) {
            toast.error(error.response?.data?.message || 'File upload failed.');
        } finally {
            setIsUploading(false);
            setFile(null);
        }
    };

    return (
        <div className="flex items-center space-x-4">
            <label className="block">
                <span className="sr-only">Choose file</span>
                <input type="file" onChange={handleFileChange} accept=".csv, .xlsx, .xls"
                    className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100" />
            </label>
            <button
                onClick={handleUpload}
                disabled={isUploading}
                className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:bg-gray-500"
            >
                {isUploading ? 'Uploading...' : 'Upload'}
            </button>
        </div>
    );
};

export default FileUpload;