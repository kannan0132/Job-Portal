import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const ResetPassword = () => {
    const { token } = useParams();
    const navigate = useNavigate();
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) return alert('Passwords do not match');

        try {
            await axios.put(`http://localhost:5000/api/auth/reset-password/${token}`, { password });
            alert('Password reset successful. Please login.');
            navigate('/login');
        } catch (err) {
            alert(err.response?.data?.message || 'Reset failed');
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card glass">
                <h2>Reset Password</h2>
                <p>Enter your new password below.</p>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>New Password</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>Confirm Password</label>
                        <input
                            type="password"
                            required
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="btn btn-primary w-full">Reset Password</button>
                </form>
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
      `}</style>
        </div>
    );
};

export default ResetPassword;
