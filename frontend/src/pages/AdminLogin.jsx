import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [adminKey, setAdminKey] = useState('');
  const [error, setError] = useState('');
  const { setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const { data } = await axios.post('http://localhost:5000/api/auth/admin-login', {
        email,
        password,
        adminKey
      });

      // Store user data
      localStorage.setItem('user', JSON.stringify(data));
      setUser(data);

      // Redirect to admin dashboard
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'Admin login failed');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card glass">
        <div className="admin-header">
          <div className="admin-icon">🔐</div>
          <h2>Admin Access</h2>
          <p>Secure admin portal login</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Admin Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@jobportal.com"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>
          <div className="form-group">
            <label>Admin Secret Key</label>
            <input
              type="password"
              required
              value={adminKey}
              onChange={(e) => setAdminKey(e.target.value)}
              placeholder="Enter admin secret key"
            />
          </div>
          <button type="submit" className="btn btn-primary w-full">
            Access Admin Panel
          </button>
        </form>

        <div className="auth-footer">
          <Link to="/login">← Back to Regular Login</Link>
        </div>
      </div>

      <style>{`
        .auth-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 90vh;
          padding: 2rem;
        }
        .auth-card {
            padding: 3.5rem;
            width: 100%;
            max-width: 500px;
            border-radius: 3rem;
            transition: all 0.4s ease;
            background: rgba(255, 255, 255, 0.7) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 40px 100px -20px rgba(15, 23, 42, 0.1);
        }
        .auth-card:hover { transform: translateY(-5px); border-color: var(--emerald); box-shadow: 0 40px 100px -20px rgba(15, 23, 42, 0.15); }
        
        .admin-header {
          text-align: center;
          margin-bottom: 3rem;
        }
        .admin-icon {
          font-size: 3.5rem;
          margin-bottom: 1.5rem;
          display: inline-block;
        }
        h2 { 
          margin-bottom: 0.5rem; 
          color: var(--slate-900);
          font-size: 2.2rem;
          font-weight: 800;
          letter-spacing: -1px;
        }
        p { 
          color: #64748b; 
          font-size: 1.1rem;
          margin-bottom: 0;
        }
        
        .error-message {
          background: rgba(239, 68, 68, 0.1);
          border: 1.5px solid rgba(239, 68, 68, 0.2);
          color: #ef4444;
          padding: 1.25rem;
          border-radius: 1.25rem;
          margin-bottom: 2rem;
          font-weight: 700;
          text-align: center;
          font-size: 0.95rem;
        }
        
        .form-group { margin-bottom: 1.75rem; }
        label { 
          display: block; 
          margin-bottom: 0.8rem; 
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 1px;
          font-size: 0.85rem;
        }
        
        input {
          width: 100%;
          padding: 1.2rem;
          border-radius: 1.25rem;
          border: 1px solid rgba(0, 0, 0, 0.05);
          font-size: 1rem;
          background: rgba(255, 255, 255, 0.8);
          color: var(--slate-900);
          transition: all 0.3s;
        }
        input:focus {
          outline: none;
          border-color: var(--emerald);
          background: white;
          box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.08);
        }
        input::placeholder { color: #94a3b8; }
        
        .btn-primary { 
          width: 100%; 
          margin-top: 1.5rem;
          padding: 1.2rem;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          border-radius: 1.25rem;
          font-size: 1rem;
          box-shadow: 0 10px 20px -5px rgba(16, 185, 129, 0.3);
        }
        
        .auth-footer { 
          margin-top: 2.5rem; 
          text-align: center; 
        }
        .auth-footer a { 
          color: #64748b; 
          font-weight: 700;
          text-decoration: none;
          transition: all 0.3s;
          font-size: 1rem;
        }
        .auth-footer a:hover { color: var(--emerald); }
      `}</style>
    </div>
  );
};

export default AdminLogin;
