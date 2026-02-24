import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'jobseeker',
    });
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await register(formData.name, formData.email, formData.password, formData.role);
            navigate('/');
        } catch (err) {
            alert(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card glass">
                <h2>Join JobPortal</h2>
                <p>Create an account to get started</p>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>
                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            required
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        />
                    </div>
                    <div className="form-group">
                        <label>I am a:</label>
                        <select
                            value={formData.role}
                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        >
                            <option value="jobseeker">Job Seeker</option>
                            <option value="recruiter">Recruiter</option>
                        </select>
                    </div>
                    <button type="submit" className="btn btn-primary w-full">Register</button>
                </form>
                <p className="auth-footer">
                    Already have an account? <Link to="/login">Login</Link>
                </p>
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
          max-width: 480px;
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
        input, select {
          width: 100%;
          padding: 1rem;
          border-radius: 1rem;
          background: rgba(255, 255, 255, 0.8);
          border: 1px solid rgba(0, 0, 0, 0.05);
          color: var(--slate-900);
          font-size: 1rem;
          transition: all 0.3s;
        }
        input:focus, select:focus {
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

export default Register;
