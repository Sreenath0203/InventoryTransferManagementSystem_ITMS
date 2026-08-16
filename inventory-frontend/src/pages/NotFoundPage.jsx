import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div className="error-state" style={{ paddingTop: '80px' }}>
      <span className="icon" style={{ fontSize: '64px', color: '#c4c5d5' }}>
        search_off
      </span>
      <h3 style={{ fontSize: '24px' }}>Page Not Found</h3>
      <p>The page you are looking for does not exist.</p>
      <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>
        <span className="icon">home</span>
        Go to Dashboard
      </button>
    </div>
  );
}
