import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="glass" style={{ padding: '4rem', textAlign: 'center', marginTop: '2rem' }}>
      <h1 style={{ fontSize: '4rem', marginBottom: '1rem', color: 'var(--primary)' }}>404</h1>
      <h2 style={{ marginBottom: '2rem' }}>Page Not Found</h2>
      <p style={{ marginBottom: '2rem' }}>The page you are looking for doesn't exist or has been moved.</p>
      <Link to="/" className="btn btn-primary">Go to Dashboard</Link>
    </div>
  );
};

export default NotFound;
