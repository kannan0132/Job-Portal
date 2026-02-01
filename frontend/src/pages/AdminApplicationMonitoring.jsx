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
        .admin-applications-page { padding-top: 2rem; }
        .page-header { padding: 2rem; margin-bottom: 2rem; }
        .stats-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 1.5rem; margin-bottom: 2rem; }
        .stat-card { padding: 1.5rem; text-align: center; }
        .stat-card h3 { font-size: 2rem; color: var(--primary); margin-bottom: 0.5rem; }
        .stat-card p { color: var(--gray); font-size: 0.9rem; }
        
        .applications-table-container { padding: 1rem; overflow-x: auto; }
        .applications-table { width: 100%; border-collapse: collapse; }
        .applications-table th, .applications-table td { padding: 1.25rem 1rem; text-align: left; border-bottom: 1px solid #f1f5f9; }
        .applications-table small { color: var(--gray); font-size: 0.85rem; }
        
        .status-badge { padding: 0.25rem 0.6rem; border-radius: 4px; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; }
        .status-badge.pending { background: #fef3c7; color: #92400e; }
        .status-badge.reviewed { background: #dbeafe; color: #1e40af; }
        .status-badge.accepted { background: #d1fae5; color: #065f46; }
        .status-badge.rejected { background: #fee2e2; color: #991b1b; }
      `}</style>
        </div>
    );
};

export default AdminApplicationMonitoring;
