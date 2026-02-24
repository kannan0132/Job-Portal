import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const AdminApplicationMonitoring = () => {
    const { user } = useContext(AuthContext);
    const [applications, setApplications] = useState([]);
    const [stats, setStats] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const [appsRes, statsRes] = await Promise.all([
                    axios.get('http://localhost:5000/api/admin/applications', config),
                    axios.get('http://localhost:5000/api/admin/applications/stats', config)
                ]);
                setApplications(appsRes.data);
                setStats(statsRes.data);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching applications');
                setLoading(false);
            }
        };
        fetchData();
    }, [user]);

    if (loading) return <div className="container">Loading Applications...</div>;

    return (
        <div className="container admin-applications-page">
            <div className="page-header glass">
                <h1>Application Monitoring</h1>
                <p>Track all job applications and hiring activity</p>
            </div>

            <div className="stats-grid">
                <div className="stat-card glass">
                    <h3>{stats.total || 0}</h3>
                    <p>Total Applications</p>
                </div>
                <div className="stat-card glass">
                    <h3>{stats.pending || 0}</h3>
                    <p>Pending</p>
                </div>
                <div className="stat-card glass">
                    <h3>{stats.reviewed || 0}</h3>
                    <p>Reviewed</p>
                </div>
                <div className="stat-card glass">
                    <h3>{stats.accepted || 0}</h3>
                    <p>Accepted</p>
                </div>
                <div className="stat-card glass">
                    <h3>{stats.rejected || 0}</h3>
                    <p>Rejected</p>
                </div>
            </div>

            <div className="applications-table-container glass">
                <table className="applications-table">
                    <thead>
                        <tr>
                            <th>Applicant</th>
                            <th>Job Title</th>
                            <th>Company</th>
                            <th>Status</th>
                            <th>Applied Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {applications.map(app => (
                            <tr key={app._id}>
                                <td><strong>{app.jobseeker?.name || 'N/A'}</strong><br /><small>{app.jobseeker?.email}</small></td>
                                <td>{app.job?.title || 'N/A'}</td>
                                <td>{app.job?.company || 'N/A'}</td>
                                <td>
                                    <span className={`status-badge ${app.status.toLowerCase()}`}>
                                        {app.status}
                                    </span>
                                </td>
                                <td>{new Date(app.createdAt).toLocaleDateString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <style>{`
        .admin-applications-page { padding-top: 2rem; padding-bottom: 4rem; }
        .page-header { 
            padding: 3.5rem; margin-bottom: 4rem; border-radius: 2.5rem; 
            background: rgba(255, 255, 255, 0.5) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 40px 100px -20px rgba(15, 23, 42, 0.05);
        }
        .page-header h1 { color: var(--slate-900); font-weight: 800; letter-spacing: -1px; }
        .page-header p { color: #64748b; font-size: 1.1rem; }

        .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1.5rem; margin-bottom: 4rem; }
        .stat-card { 
            padding: 2rem; text-align: center; border-radius: 2rem; transition: all 0.3s ease; 
            background: rgba(255, 255, 255, 0.7) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 20px 40px -10px rgba(15, 23, 42, 0.05);
        }
        .stat-card:hover { transform: translateY(-5px); border-color: rgba(168, 85, 247, 0.2); background: white !important; box-shadow: 0 30px 60px -15px rgba(15, 23, 42, 0.1); }
        .stat-card h3 { font-size: 2.5rem; color: var(--emerald); margin-bottom: 0.5rem; font-weight: 900; }
        .stat-card p { color: #64748b; font-size: 0.85rem; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; }
        
        .applications-table-container { 
            padding: 2rem; border-radius: 2.5rem; overflow: hidden; 
            background: rgba(255, 255, 255, 0.7) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 20px 40px -10px rgba(15, 23, 42, 0.05);
        }
        .applications-table { width: 100%; border-collapse: collapse; }
        .applications-table th, .applications-table td { padding: 1.5rem 1rem; text-align: left; border-bottom: 1px solid rgba(0, 0, 0, 0.05); }
        .applications-table th { color: #64748b; font-weight: 700; text-transform: uppercase; font-size: 0.85rem; letter-spacing: 1px; }
        .applications-table td { color: var(--slate-800); font-size: 1rem; }
        .applications-table td strong { color: var(--slate-900); font-weight: 700; font-size: 1.1rem; }
        .applications-table small { color: #64748b; font-size: 0.85rem; font-weight: 500; }
        
        .status-badge { padding: 0.4rem 1rem; border-radius: 99px; font-size: 0.75rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; }
        .status-badge.pending { background: rgba(251, 191, 36, 0.1); color: #fbbf24; border: 1px solid rgba(251, 191, 36, 0.1); }
        .status-badge.reviewed { background: rgba(168, 85, 247, 0.1); color: var(--amethyst); border: 1px solid rgba(168, 85, 247, 0.1); }
        .status-badge.accepted { background: rgba(16, 185, 129, 0.1); color: var(--emerald); border: 1px solid rgba(16, 185, 129, 0.1); }
        .status-badge.rejected { background: rgba(239, 68, 68, 0.1); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.1); }
      `}</style>
        </div>
    );
};

export default AdminApplicationMonitoring;
