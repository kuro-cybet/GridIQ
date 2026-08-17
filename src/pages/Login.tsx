import React, { useState } from 'react';
import { Zap, ShieldCheck } from 'lucide-react';

interface LoginProps {
  onLogin: (role: 'operator' | 'viewer') => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password.');
      return;
    }

    // Mock Authentication Logic
    const role = (username.toLowerCase().includes('admin') || username.toLowerCase().includes('operator')) 
      ? 'operator' 
      : 'viewer';
      
    onLogin(role);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo"><Zap size={32} /></div>
          <h2>GridIQ</h2>
          <p>Smart Renewable Control</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {error && <div className="login-error">{error}</div>}
          
          <div className="form-group">
            <label>Operator ID / Username</label>
            <input 
              type="text" 
              value={username} 
              onChange={e => setUsername(e.target.value)} 
              placeholder="e.g. admin or viewer"
              autoComplete="username"
            />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </div>

          <button type="submit" className="btn-primary full-width login-btn">
            Authenticate Session
          </button>
        </form>

        <div className="login-footer">
          <ShieldCheck size={14}/>
          <span>Prototype Environment</span>
        </div>
      </div>
      <div className="login-hint">
        <strong>Simulation Hints:</strong><br/>
        Login with <code>admin</code> for full controls.<br/>
        Login with <code>viewer</code> for read-only mode.
      </div>
    </div>
  );
};
