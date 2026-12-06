import { useEffect, useState } from 'react';

export default function App() {
  const [apiStatus, setApiStatus] = useState('Checking backend...');

  useEffect(() => {
    fetch('http://localhost:5000/api/health')
      .then((response) => response.json())
      .then((data) => setApiStatus(data.message))
      .catch(() => setApiStatus('Backend not connected yet'));
  }, []);

  return (
    <main className="page">
      <div className="banner">PulseWorks AI | development</div>
      <section className="welcome">
        <p className="eyebrow">WORKSPACE MANAGEMENT</p>
        <h1>Welcome to PulseWorks AI</h1>
        <p>Your task management workspace starts here.</p>
        <div className="status">API status: {apiStatus}</div>
      </section>
    </main>
  );
}
