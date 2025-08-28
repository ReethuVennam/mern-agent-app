// src/components/DistributedLists.js

import React, { useState, useEffect, useMemo } from 'react';
import apiClient from '../services/api';

function DistributedLists({ refreshKey }) {
  const [lists, setLists] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLists = async () => {
      setIsLoading(true);
      try {
        const response = await apiClient.get('/lists/distributed');
        setLists(response.data);
      } catch (error) {
        console.error('Error fetching distributed lists:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLists();
  }, [refreshKey]); // This effect re-runs whenever the refreshKey changes

  // Group items by agent using useMemo for performance
  const groupedLists = useMemo(() => {
    if (!lists || lists.length === 0) return {};
    
    return lists.reduce((acc, item) => {
      const agentName = item.assignedTo ? item.assignedTo.name : 'Unassigned';
      if (!acc[agentName]) {
        acc[agentName] = [];
      }
      acc[agentName].push(item);
      return acc;
    }, {});
  }, [lists]);

  if (isLoading) {
    return <div className="card"><h3>Loading Lists...</h3></div>;
  }
  
  return (
    <div className="card">
      <h3> Distributed Lists</h3>
      <div className="lists-container">
        {Object.keys(groupedLists).length > 0 ? (
          Object.entries(groupedLists).map(([agentName, items]) => (
            <div key={agentName} className="agent-list">
              <h4>{agentName} ({items.length} items)</h4>
              <ul>
                {items.map((item) => (
                  <li key={item._id}>
                    <strong>👤 {item.firstName}</strong> -  {item.phone} <br />
                    {item.notes && <small> Notes: {item.notes}</small>}
                  </li>
                ))}
              </ul>
            </div>
          ))
        ) : (
          <p>No lists have been distributed yet. Upload a CSV or XLSX file to begin.</p>
        )}
      </div>
    </div>
  );
}

export default DistributedLists;