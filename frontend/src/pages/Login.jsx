import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            navigate('/');
        } catch (err) {
            alert(err.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card glass">
                <h2>Welcome Back</h2>
                <p>Login to your JobPortal account</p>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <div style={{ textAlign: 'right', marginBottom: '1rem' }}>
                        <Link to="/forgot-password" style={{ fontSize: '0.85rem', color: 'var(--primary)' }}>Forgot Password?</Link>
                    </div>
                    <button type="submit" className="btn btn-primary w-full">Login</button>
                </form>
                <p className="auth-footer">
                    Don't have an account? <Link to="/register">Register</Link>
                </p>
                <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                    <Link to="/admin/login" style={{ color: '#64748b', fontSize: '0.85rem', textDecoration: 'none' }}>Admin Login</Link>
                </div>
            </div>

            <style>{`
        .auth-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 85vh;
          padding: 2rem;
        }
        .auth-card {
          padding: 3.5rem;
          width: 100%;
          max-width: 420px;
          border-radius: 2.5rem;
          text-align: center;
          background: rgba(255, 255, 255, 0.7) !important;
          border: 1px solid rgba(0, 0, 0, 0.05);
          box-shadow: 0 40px 100px -20px rgba(15, 23, 42, 0.1);
        }
        h2 { margin-bottom: 0.5rem; color: var(--slate-900); font-weight: 800; font-size: 2rem; letter-spacing: -1px; }
        p { color: #64748b; margin-bottom: 2.5rem; font-size: 1rem; }
        .form-group { margin-bottom: 1.5rem; text-align: left; }
        label { display: block; margin-bottom: 0.6rem; font-weight: 600; color: #64748b; font-size: 0.9rem; }
        input {
          width: 100%;
          padding: 1rem;
          border-radius: 1rem;
          background: rgba(255, 255, 255, 0.8);
          border: 1px solid rgba(0, 0, 0, 0.05);
          color: var(--slate-900);
          font-size: 1rem;
          transition: all 0.3s;
        }
        input:focus {
          border-color: var(--emerald);
          background: white;
          box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.08);
          outline: none;
        }
        .w-full { width: 100%; margin-top: 1.5rem; padding: 1rem; font-size: 1.1rem; }
        .auth-footer { margin-top: 2rem; text-align: center; font-size: 0.95rem; color: #64748b; }
        .auth-footer a { color: var(--emerald); font-weight: 700; text-decoration: none; transition: all 0.3s; }
        .auth-footer a:hover { color: var(--amethyst); }
      `}</style>
        </div>
    );
};

export default Login;
