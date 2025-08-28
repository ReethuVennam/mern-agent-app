// src/components/AddAgentForm.js
import React, { useState } from 'react';
import apiClient from '../services/api';

function AddAgentForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await apiClient.post('/agents', { name, email, mobile, password });
      setMessage('Agent created successfully!');
      // Clear the form
      setName('');
      setEmail('');
      setMobile('');
      setPassword('');
    } catch (error) {
      setMessage('Failed to create agent. Email might already exist.');
      console.error(error);
    }
  };

  return (
    <div className="card">
      <h3>Add New Agent</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required />
        </div>
        <div className="form-group">
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
        </div>
        <div className="form-group">
          <input type="text" value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="Mobile with country code" required />
        </div>
        <div className="form-group">
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
        </div>
        <button type="submit">Add Agent</button>
      </form>
      {message && <p className="feedback-message">{message}</p>}
    </div>
  );
}

export default AddAgentForm;