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
          background: rgba(15, 23, 42, 0.75);
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          padding: 1rem 0;
          margin-bottom: 2rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        .nav-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          font-size: 1.5rem;
          font-weight: 800;
          color: #f8fafc;
          text-shadow: 0 0 20px rgba(56, 189, 248, 0.3);
        }
        .logo span { color: #38bdf8; }
        .nav-links {
          display: flex;
          gap: 2rem;
          align-items: center;
        }
        .nav-links a {
          font-weight: 500;
          color: #cbd5e1;
          transition: all 0.2s;
        }
        .nav-links a:hover { 
            color: #38bdf8; 
            text-shadow: 0 0 10px rgba(56, 189, 248, 0.5);
        }
        .user-name {
          font-weight: 600;
          color: #38bdf8;
          background: rgba(56, 189, 248, 0.1);
          padding: 0.4rem 0.8rem;
          border-radius: 99px;
          border: 1px solid rgba(56, 189, 248, 0.2);
        }
        .btn-logout {
          background: none;
          border: none;
          color: #ef4444;
          font-weight: 600;
          cursor: pointer;
          transition: color 0.2s;
        }
        .btn-logout:hover { color: #f87171; }
      `}</style>
    </nav>
  );
};

export default Navbar;
