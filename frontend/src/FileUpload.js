import React, { useState } from 'react';
import axios from 'axios';

const FileUpload = () => {
    const [file, setFile] = useState(null); // Stores the physical file
    const [status, setStatus] = useState('idle'); // 'idle' | 'uploading' | 'success' | 'error'

    const handleFileChange = (e) => {
        setFile(e.target.files[0]); // Get the first file selected
        setStatus('idle'); // Reset status if they pick a new file
    };

    const handleUpload = async () => {
        if (!file) return alert("Please select a file first!");

        const formData = new FormData();
        formData.append('pdf_file', file);
        formData.append('title', file.name);

        setStatus('uploading');

        try {
            // This sends the file to your Django 'upload/' address
            await axios.post('http://127.0.0.1:8000/api/upload/', formData);
            setStatus('success');
        } catch (error) {
            console.error(error);
            setStatus('error');
        }
    };

    return (
        <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
            <h3>Legal Document Uploader</h3>
            <input type="file" onChange={handleFileChange} accept=".pdf" />
            <br /><br />
            
            <button onClick={handleUpload} disabled={status === 'uploading'}>
                {status === 'uploading' ? 'Processing...' : 'Upload & Index'}
            </button>

            {/* Success/Error Messages */}
            {status === 'success' && (
                <p style={{ color: 'green', fontWeight: 'bold' }}>
                    ✅ PDF successfully saved and indexed in Qdrant!
                </p>
            )}
            {status === 'error' && (
                <p style={{ color: 'red' }}>❌ Error uploading file. Check your Django console.</p>
            )}
        </div>
    );
};

export default FileUpload;