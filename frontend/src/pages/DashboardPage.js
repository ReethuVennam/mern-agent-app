// src/pages/DashboardPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AddAgentForm from '../components/AddAgentForm';
import FileUpload from '../components/FileUpload';
import DistributedLists from '../components/DistributedLists';

function DashboardPage() {
  const navigate = useNavigate();
  // This 'key' is a simple trick to force the list component to re-fetch data
  const [refreshKey, setRefreshKey] = useState(0);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
    window.location.reload();
  };

  const handleUploadSuccess = () => {
    // Increment the key to trigger a refresh in the DistributedLists component
    setRefreshKey(prevKey => prevKey + 1);
  };

  return (
    <div>
      <nav className="navbar">
        <h1>Admin Dashboard</h1>
        <button onClick={handleLogout}>Logout</button>
      </nav>
      <main className="container">
        <div className="dashboard-grid">
          <AddAgentForm />
          <FileUpload onUploadSuccess={handleUploadSuccess} />
        </div>
        <DistributedLists refreshKey={refreshKey} />
      </main>
    </div>
  );
}

export default DashboardPage;