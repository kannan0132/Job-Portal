import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const VerifyEmail = () => {
    const { token } = useParams();
    const [status, setStatus] = useState('verifying');

    useEffect(() => {
        const verify = async () => {
            try {
                await axios.get(`http://localhost:5000/api/auth/verify/${token}`);
                setStatus('success');
            } catch (err) {
                setStatus('error');
            }
        };
        verify();
    }, [token]);

    return (
        <div className="auth-container">
            <div className="auth-card glass">
                {status === 'verifying' && <h2>Verifying your email...</h2>}
                {status === 'success' && (
                    <>
                        <h2>Email Verified!</h2>
                        <p>You can now log in to your account.</p>
                        <Link to="/login" className="btn btn-primary">Login Now</Link>
                    </>
                )}
                {status === 'error' && (
                    <>
                        <h2>Verification Failed</h2>
                        <p>The link might be invalid or expired.</p>
                        <Link to="/register">Try Registering Again</Link>
                    </>
                )}
            </div>

            <style>{`
        .auth-container { display: flex; justify-content: center; align-items: center; min-height: 85vh; padding: 2rem; text-align: center; }
        .auth-card { 
            padding: 4rem; width: 100%; max-width: 500px; border-radius: 2.5rem; 
            background: rgba(255, 255, 255, 0.7) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 40px 100px -20px rgba(15, 23, 42, 0.1);
        }
        h2 { margin-bottom: 1rem; color: var(--slate-900); font-weight: 800; font-size: 2.2rem; letter-spacing: -1px; }
        p { margin-bottom: 2.5rem; color: #64748b; font-size: 1.1rem; line-height: 1.6; }
        a { color: var(--emerald); font-weight: 700; text-decoration: none; transition: all 0.3s; }
        a:hover { color: var(--amethyst); }
        .btn-primary { padding: 1.1rem 2.5rem; font-size: 1.1rem; font-weight: 800; border-radius: 99px; display: inline-block; }
      `}</style>
        </div>
    );
};

export default VerifyEmail;
