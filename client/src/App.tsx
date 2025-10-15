import { useState, useEffect } from 'react'
import './App.css'

interface HealthResponse {
  status: string;
  message: string;
}

function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/health')
      .then(res => res.json())
      .then(data => {
        setHealth(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching health:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="App">
      <h1>Full-stack TypeScript App</h1>
      <div className="card">
        <h2>Server Status</h2>
        {loading ? (
          <p>Loading...</p>
        ) : health ? (
          <div>
            <p>Status: {health.status}</p>
            <p>Message: {health.message}</p>
          </div>
        ) : (
          <p>Failed to connect to server</p>
        )}
      </div>
      <p className="description">
        React + TypeScript + Vite (Client) <br />
        Node.js + Express + PostgreSQL (Server)
      </p>
    </div>
  )
}

export default App
