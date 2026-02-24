import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar glass">
      <div className="container nav-content">
        <Link to="/" className="logo">Job<span>Portal</span></Link>
        <div className="nav-links">
          <Link to="/browse-jobs">Find Jobs</Link>
          {user ? (
            <>
              {user.role === 'jobseeker' && <Link to="/applied-jobs">My Applications</Link>}
              {user.role === 'recruiter' && (
                <>
                  <Link to="/manage-jobs">Manage Jobs</Link>
                  <Link to="/post-job">Post Job</Link>
                </>
              )}
              <Link to="/notifications">Alerts</Link>
              <Link to="/profile">Profile</Link>
              {user.role === 'admin' && <Link to="/admin">Admin</Link>}
              <button onClick={logout} className="btn-logout">Logout</button>
              <span className="user-name">Hi, {user.name.split(' ')[0]}</span>
            </>
          ) : (
            <>
              <Link to="/admin/login">Admin</Link>
              <Link to="/login">Login</Link>
              <Link to="/register" className="btn btn-primary">Sign Up</Link>
            </>
          )}
        </div>
      </div>

      <style>{`
        .navbar {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(25px);
          -webkit-backdrop-filter: blur(25px);
          padding: 1.25rem 0;
          margin-bottom: 2rem;
          box-shadow: 0 10px 40px -10px rgba(15, 23, 42, 0.05);
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        }
        .nav-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          font-size: 1.6rem;
          font-weight: 900;
          color: var(--slate-900);
          letter-spacing: -1px;
        }
        .logo span { 
          background: linear-gradient(135deg, var(--emerald), var(--amethyst));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .nav-links {
          display: flex;
          gap: 2.5rem;
          align-items: center;
        }
        .nav-links a {
          font-weight: 600;
          color: var(--slate-800);
          font-size: 0.95rem;
          letter-spacing: 0.5px;
          transition: all 0.3s;
        }
        .nav-links a:hover { 
          color: var(--emerald); 
        }
        .user-name {
          font-weight: 700;
          color: var(--emerald);
          background: rgba(16, 185, 129, 0.08);
          padding: 0.5rem 1rem;
          border-radius: 99px;
          border: 1px solid rgba(16, 185, 129, 0.15);
          font-size: 0.9rem;
        }
        .btn-logout {
          background: none;
          border: none;
          color: #ef4444;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          font-size: 0.9rem;
          opacity: 0.8;
        }
        .btn-logout:hover { 
          color: #dc2626; 
          opacity: 1;
          transform: translateY(-1px);
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
