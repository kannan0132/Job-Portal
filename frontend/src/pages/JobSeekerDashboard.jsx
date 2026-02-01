import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const JobSeekerDashboard = () => {
    const { user } = useContext(AuthContext);
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const { data } = await axios.get('http://localhost:5000/api/dashboard/jobseeker', config);
                setData(data);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching dashboard');
                setLoading(false);
            }
        };
        if (user) fetchDashboard();
    }, [user]);

    if (loading) return <div className="container">Loading Dashboard...</div>;

    return (
        <div className="container dashboard-page">
            <div className="dashboard-header glass">
                <h1>Welcome, {user.name}!</h1>
                <p>Here's what's happening with your job search today.</p>
            </div>

            <div className="stats-grid">
                <div className="stat-card glass">
                    <h3>Applications</h3>
                    <p className="stat-number">{data.applicationsCount}</p>
                    <span className="stat-label">{data.stats.pending} Pending</span>
                </div>
                <div className="stat-card glass">
                    <h3>Saved Jobs</h3>
                    <p className="stat-number">{data.savedJobsCount}</p>
                    <Link to="/saved-jobs" className="stat-link">View saved</Link>
                </div>
                <div className="stat-card glass">
                    <h3>Offers</h3>
                    <p className="stat-number">{data.stats.accepted}</p>
                    <span className="stat-label">Accepted jobs</span>
                </div>
            </div>

            <div className="dashboard-content">
                <div className="recent-section glass">
                    <h3>Recent Applications</h3>
                    <div className="recent-list">
                        {data.recentApplications.length > 0 ? (
                            data.recentApplications.map(app => (
                                <div key={app._id} className="recent-item">
                                    <div style={{ flex: 1 }}>
                                        <strong>{app.job.title}</strong>
                                        <p>{app.job.company}</p>
                                    </div>
                                    <div className="mini-track">
                                        <div className={`track-dot ${app.status === 'Pending' ? 'active' : 'done'}`}></div>
                                        <div className={`track-dot ${app.status === 'Reviewed' ? 'active' : app.status !== 'Pending' ? 'done' : ''}`}></div>
                                        <div className={`track-dot ${['Accepted', 'Rejected'].includes(app.status) ? (app.status === 'Rejected' ? 'error' : 'done') : ''}`}></div>
                                    </div>
                                    <span className={`status-small ${app.status.toLowerCase()}`}>{app.status}</span>
                                </div>
                            ))
                        ) : (
                            <p>No recent applications.</p>
                        )}
                    </div>
                    <Link to="/applied-jobs" className="btn-text">View all applications →</Link>
                </div>
            </div>

            <style>{`
        .dashboard-page { padding-top: 2rem; padding-bottom: 4rem; color: #f1f5f9; }
        .dashboard-header { padding: 3rem; margin-bottom: 3rem; background: rgba(15, 23, 42, 0.7) !important; border: 1px solid rgba(255, 255, 255, 0.1); backdrop-filter: blur(12px); border-radius: 1rem; }
        .dashboard-header h1 { color: #f8fafc; }
        .dashboard-header p { color: #cbd5e1; }
        
        .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; margin-bottom: 3rem; }
        .stat-card { padding: 2.5rem; text-align: center; background: rgba(15, 23, 42, 0.7) !important; border-radius: 2rem; border: 1px solid rgba(255, 255, 255, 0.1); backdrop-filter: blur(12px); box-shadow: 0 10px 30px rgba(0,0,0,0.3); }
        .stat-card h3 { color: #e2e8f0; margin-bottom: 1rem; }
        .stat-number { font-size: 3rem; font-weight: 900; color: #38bdf8; margin: 0.5rem 0; text-shadow: 0 0 20px rgba(56, 189, 248, 0.4); }
        .stat-label { color: #94a3b8; font-size: 1rem; font-weight: 600; }
        .stat-link { color: #38bdf8; font-size: 0.95rem; text-decoration: underline; font-weight: 600; }

        .recent-section { padding: 2.5rem; background: rgba(15, 23, 42, 0.7) !important; border-radius: 2rem; border: 1px solid rgba(255, 255, 255, 0.1); backdrop-filter: blur(12px); }
        .recent-section h3 { color: #f8fafc; margin-bottom: 1.5rem; }
        .recent-list { margin: 1.5rem 0; }
        .recent-item { display: flex; justify-content: space-between; align-items: center; padding: 1rem 0; border-bottom: 1px solid rgba(255, 255, 255, 0.1); }
        .recent-item strong { color: #f1f5f9; }
        .recent-item p { color: #94a3b8; }
        
        .status-small { font-size: 0.75rem; padding: 0.2rem 0.5rem; border-radius: 4px; font-weight: 600; text-transform: uppercase; }
        .status-small.pending { background: rgba(254, 243, 199, 0.1); color: #fcd34d; border: 1px solid rgba(252, 211, 77, 0.2); }
        .status-small.reviewed { background: rgba(186, 230, 253, 0.1); color: #38bdf8; border: 1px solid rgba(56, 189, 248, 0.2); }
        .status-small.accepted { background: rgba(220, 252, 231, 0.1); color: #4ade80; border: 1px solid rgba(74, 222, 128, 0.2); }
        .status-small.rejected { background: rgba(254, 226, 226, 0.1); color: #f87171; border: 1px solid rgba(248, 113, 113, 0.2); }
        
        .mini-track { display: flex; gap: 6px; margin-right: 1.5rem; }
        .track-dot { width: 8px; height: 8px; background: rgba(255,255,255,0.2); border-radius: 50%; }
        .track-dot.active { background: #38bdf8; transform: scale(1.2); box-shadow: 0 0 8px #38bdf8; }
        .track-dot.done { background: #38bdf8; opacity: 0.6; }
        .track-dot.error { background: #ef4444; opacity: 1; }

        .btn-text { color: #38bdf8; font-weight: 600; font-size: 0.9rem; }
        .btn-text:hover { color: #7dd3fc; }
      `}</style>
        </div>
    );
};

export default JobSeekerDashboard;
