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
          min-height: 80vh;
        }
        .auth-card {
          padding: 2.5rem;
          width: 100%
          max-width: 450px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
          border: 1px solid rgba(239, 68, 68, 0.3);
        }
        .admin-header {
          text-align: center;
          margin-bottom: 2rem;
        }
        .admin-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
          filter: drop-shadow(0 0 10px rgba(239, 68, 68, 0.5));
        }
        h2 { 
          margin-bottom: 0.5rem; 
          color: #ef4444;
          font-size: 2rem;
        }
        p { 
          color: var(--gray); 
          margin-bottom: 0;
        }
        .error-message {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          color: #ef4444;
          padding: 1rem;
          border-radius: 0.5rem;
          margin-bottom: 1.5rem;
          font-weight: 500;
        }
        .form-group { 
          margin-bottom: 1.25rem; 
        }
        label { 
          display: block; 
          margin-bottom: 0.5rem; 
          font-weight: 600;
          color: #cbd5e1;
        }
        input {
          width: 100%;
          padding: 0.85rem;
          border-radius: 0.5rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
          font-size: 1rem;
          background: rgba(30, 41, 59, 0.6);
          color: white;
        }
        input:focus {
          outline: none;
          border-color: #ef4444;
          box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.2);
        }
        input::placeholder {
          color: #64748b;
        }
        .w-full { 
          width: 100%; 
          margin-top: 1rem;
          background: #ef4444;
          font-weight: 700;
        }
        .w-full:hover {
          background: #dc2626;
        }
        .auth-footer { 
          margin-top: 2rem; 
          text-align: center; 
          font-size: 0.9rem; 
        }
        .auth-footer a { 
          color: var(--primary); 
          font-weight: 600;
          text-decoration: none;
        }
        .auth-footer a:hover {
          text-decoration: underline;
        }
      `}</style>
        </div>
    );
};

export default AdminLogin;
