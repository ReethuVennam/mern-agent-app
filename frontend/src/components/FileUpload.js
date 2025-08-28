// src/components/FileUpload.js

import React, { useState } from 'react';
import apiClient from '../services/api'; // Your configured axios instance

function FileUpload({ onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setMessage('Please select a file to upload.');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    setIsUploading(true);
    setMessage('Uploading and processing...');

    try {
      const response = await apiClient.post('/lists/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setMessage(response.data.message);
      onUploadSuccess(); // Notify parent component to refresh the list
    } catch (error) {
      // Display a user-friendly error from the server response
      const errorMessage = error.response?.data?.message || 'Error uploading file.';
      setMessage(errorMessage);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="card">
      <h3>Upload & Distribute List</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input 
            type="file" 
            onChange={handleFileChange} 
            accept=".csv,.xlsx,.xls" 
          />
        </div>
        <button type="submit" disabled={isUploading}>
          {isUploading ? 'Uploading...' : 'Upload and Distribute'}
        </button>
      </form>
      {message && <p className="feedback-message">{message}</p>}
    </div>
  );
}

export default FileUpload;