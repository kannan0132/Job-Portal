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
                        {data.recentApplications?.length > 0 ? (
                            data.recentApplications.map(app => (
                                <div key={app._id} className="recent-item">
                                    <div style={{ flex: 1 }}>
                                        <strong>{app.job?.title || 'Unknown Position'}</strong>
                                        <p>{app.job?.company || 'Organization no longer listed'}</p>
                                    </div>
                                    <div className="mini-track">
                                        <div className={`track-dot ${app.status === 'Pending' ? 'active' : 'done'}`}></div>
                                        <div className={`track-dot ${app.status === 'Reviewed' ? 'active' : app.status !== 'Pending' ? 'done' : ''}`}></div>
                                        <div className={`track-dot ${['Accepted', 'Rejected'].includes(app.status) ? (app.status === 'Rejected' ? 'error' : 'done') : ''}`}></div>
                                    </div>
                                    <span className={`status-small ${app.status?.toLowerCase()}`}>{app.status}</span>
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
        .dashboard-page { padding-top: 2rem; padding-bottom: 4rem; color: var(--slate-800); }
        .dashboard-header { 
            padding: 3rem; margin-bottom: 3rem; border-radius: 2rem; 
            background: rgba(255, 255, 255, 0.5) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 40px 100px -20px rgba(15, 23, 42, 0.05);
        }
        .dashboard-header h1 { color: var(--slate-900); font-weight: 800; letter-spacing: -1px; }
        .dashboard-header p { color: #64748b; font-size: 1.1rem; }
        
        .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; margin-bottom: 3rem; }
        .stat-card { 
            padding: 3rem 2rem; text-align: center; border-radius: 2.5rem; 
            background: rgba(255, 255, 255, 0.7) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 20px 40px -10px rgba(15, 23, 42, 0.05);
            transition: all 0.3s ease;
        }
        .stat-card:hover { transform: translateY(-5px); border-color: var(--emerald); background: white !important; box-shadow: 0 30px 60px -15px rgba(15, 23, 42, 0.1); }
        .stat-card h3 { color: #64748b; margin-bottom: 1rem; font-size: 1.1rem; text-transform: uppercase; letter-spacing: 1px; font-weight: 700; }
        .stat-number { font-size: 3.5rem; font-weight: 900; color: var(--emerald); margin: 0.5rem 0; }
        .stat-label { color: #64748b; font-size: 1rem; font-weight: 600; }
        .stat-link { color: var(--amethyst); font-size: 0.95rem; text-decoration: none; font-weight: 700; transition: all 0.3s; }
        .stat-link:hover { color: var(--emerald); }

        .recent-section { 
            padding: 3rem; border-radius: 2.5rem; 
            background: rgba(255, 255, 255, 0.7) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 20px 40px -10px rgba(15, 23, 42, 0.05);
        }
        .recent-section h3 { color: var(--slate-900); margin-bottom: 2rem; font-weight: 800; font-size: 1.5rem; }
        .recent-list { margin: 1.5rem 0; }
        .recent-item { display: flex; justify-content: space-between; align-items: center; padding: 1.5rem 0; border-bottom: 1px solid rgba(0, 0, 0, 0.05); }
        .recent-item strong { color: var(--slate-900); font-size: 1.1rem; }
        .recent-item p { color: #64748b; font-size: 0.95rem; }
        
        .status-small { font-size: 0.75rem; padding: 0.4rem 0.8rem; border-radius: 99px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; }
        .status-small.pending { background: rgba(0, 0, 0, 0.02); color: #64748b; border: 1px solid rgba(0, 0, 0, 0.05); }
        .status-small.reviewed { background: rgba(16, 185, 129, 0.1); color: var(--emerald); border: 1px solid rgba(16, 185, 129, 0.1); }
        .status-small.accepted { background: rgba(16, 185, 129, 0.1); color: var(--emerald); border: 1px solid rgba(16, 185, 129, 0.1); }
        .status-small.rejected { background: rgba(239, 68, 68, 0.1); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.1); }
        
        .mini-track { display: flex; gap: 8px; margin-right: 2rem; }
        .track-dot { width: 10px; height: 10px; background: rgba(0,0,0,0.05); border-radius: 50%; border: 1px solid rgba(0,0,0,0.1); }
        .track-dot.active { background: var(--emerald); transform: scale(1.3); box-shadow: 0 0 15px rgba(16, 185, 129, 0.3); border-color: transparent; }
        .track-dot.done { background: var(--emerald); opacity: 0.5; border-color: transparent; }
        .track-dot.error { background: #ef4444; opacity: 1; border-color: transparent; box-shadow: 0 0 10px rgba(239, 68, 68, 0.3); }

        .btn-text { color: var(--emerald); font-weight: 700; font-size: 1rem; text-decoration: none; transition: all 0.3s; display: inline-block; margin-top: 1rem; }
        .btn-text:hover { color: var(--amethyst); transform: translateX(5px); }
      `}</style>
        </div >
    );
};

export default JobSeekerDashboard;
