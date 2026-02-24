import { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/auth/forgot-password', { email });
            setMessage('A reset link has been sent to your email (check server console in this demo).');
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to send reset link');
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card glass">
                <h2>Forgot Password?</h2>
                <p>Enter your email and we'll send you a link to reset your password.</p>
                {message ? (
                    <div className="success-message">{message}</div>
                ) : (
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
                        <button type="submit" className="btn btn-primary w-full">Send Reset Link</button>
                    </form>
                )}
                <p className="auth-footer">
                    Back to <Link to="/login">Login</Link>
                </p>
            </div>

            <style>{`
        .auth-container { display: flex; justify-content: center; align-items: center; min-height: 85vh; padding: 2rem; }
        .auth-card { 
            padding: 3.5rem; width: 100%; max-width: 420px; border-radius: 2.5rem; text-align: center; 
            background: rgba(255, 255, 255, 0.7) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 40px 100px -20px rgba(15, 23, 42, 0.1);
        }
        h2 { margin-bottom: 0.5rem; color: var(--slate-900); font-weight: 800; font-size: 2rem; letter-spacing: -1px; }
        p { color: #64748b; margin-bottom: 2.5rem; font-size: 1rem; }
        .success-message { background: rgba(16, 185, 129, 0.08); color: var(--emerald); padding: 1.5rem; border-radius: 1rem; margin-bottom: 1.5rem; font-weight: 700; border: 1px solid rgba(16, 185, 129, 0.15); }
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
          font-weight: 600;
          transition: all 0.3s;
        }
        input:focus {
          border-color: var(--emerald);
          background: white;
          box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.08);
          outline: none;
        }
        .w-full { width: 100%; margin-top: 1rem; padding: 1rem; font-size: 1.1rem; }
        .auth-footer { margin-top: 2rem; text-align: center; font-size: 0.95rem; color: #64748b; }
        .auth-footer a { color: var(--emerald); font-weight: 700; text-decoration: none; transition: all 0.3s; }
        .auth-footer a:hover { color: var(--amethyst); }
      `}</style>
        </div>
    );
};

export default ForgotPassword;
