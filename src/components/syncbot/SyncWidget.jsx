import React, { useEffect, useState } from 'react';
import { Card, Button } from 'antd';

const SyncWidget = ({ projectId }) => {
  const [status, setStatus] = useState('Initializing...');
  const [error, setError] = useState(null);

  useEffect(() => {
    // Simulating an API call to fetch chatbot status
    const fetchChatbotStatus = async () => {
      try {
        setStatus('Loading...');
        // Replace the URL with your actual endpoint
        const response = await fetch(`/api/projects/${projectId}/chatbot/status`);
        if (!response.ok) {
          throw new Error('Failed to fetch chatbot status');
        }
        const data = await response.json();
        setStatus(data.status);
      } catch (err) {
        setError(err.message);
        setStatus('Error');
      }
    };

    fetchChatbotStatus();
  }, [projectId]);

  const handleReset = () => {
    // Function to reset the chatbot messages
    localStorage.removeItem('chat_messages');
    setStatus('Chatbot messages have been reset');
  };

  return (
    <Card style={{ marginTop: 16 }}>
      <h3>Chatbot Status</h3>
      {error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : (
        <p>{status}</p>
      )}
      <Button type="primary" onClick={handleReset}>
        Reset Chatbot Messages
      </Button>
    </Card>
  );
};

export default SyncWidget;
