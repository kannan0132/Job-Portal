import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const AdminJobManagement = () => {
    const { user } = useContext(AuthContext);
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const { data } = await axios.get('http://localhost:5000/api/admin/jobs', config);
                setJobs(data);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching jobs');
                setLoading(false);
            }
        };
        fetchJobs();
    }, [user]);

    const handleStatusUpdate = async (id, status) => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.put(`http://localhost:5000/api/admin/jobs/${id}`, { status }, config);
            setJobs(jobs.map(j => j._id === id ? { ...j, status } : j));
            alert(`Job status updated to ${status}`);
        } catch (err) {
            alert('Update failed');
        }
    };

    if (loading) return <div className="container">Loading Jobs...</div>;

    return (
        <div className="container admin-jobs-page">
            <div className="page-header glass" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1>Job Moderation</h1>
                    <p>Review and moderate all job postings system-wide</p>
                </div>
                <a
                    href="http://localhost:5000/api/admin/export/jobs"
                    className="btn btn-primary"
                    style={{ textDecoration: 'none' }}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Export CSV
                </a>
            </div>

            <div className="table-container glass">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Company</th>
                            <th>Recruiter</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {jobs.map(j => (
                            <tr key={j._id}>
                                <td><strong>{j.title}</strong></td>
                                <td>{j.company}</td>
                                <td>{j.recruiter?.name}</td>
                                <td>
                                    <span className={`status-badge ${j.status.toLowerCase()}`}>{j.status}</span>
                                </td>
                                <td className="actions-cell">
                                    <button onClick={() => handleStatusUpdate(j._id, 'Open')} className="btn-small btn-success">Open</button>
                                    <button onClick={() => handleStatusUpdate(j._id, 'Closed')} className="btn-small btn-error">Close</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <style>{`
        .admin-jobs-page { padding-top: 2rem; padding-bottom: 4rem; }
        .page-header { 
            padding: 3.5rem; margin-bottom: 4rem; border-radius: 2.5rem; 
            background: rgba(255, 255, 255, 0.5) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 40px 100px -20px rgba(15, 23, 42, 0.05);
        }
        .page-header h1 { color: var(--slate-900); font-weight: 800; letter-spacing: -1px; }
        .page-header p { color: #64748b; font-size: 1.1rem; }

        .btn-export { background: rgba(168, 85, 247, 0.1); color: var(--amethyst); border: 1.5px solid rgba(168, 85, 247, 0.2); padding: 0.8rem 1.5rem; border-radius: 99px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; transition: all 0.3s; }
        .btn-export:hover { background: var(--amethyst); color: white; transform: translateY(-2px); box-shadow: 0 10px 20px -5px rgba(168, 85, 247, 0.4); }

        .table-container { 
            padding: 2rem; border-radius: 2.5rem; overflow: hidden; 
            background: rgba(255, 255, 255, 0.7) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 20px 40px -10px rgba(15, 23, 42, 0.05);
        }
        .admin-table { width: 100%; border-collapse: collapse; }
        .admin-table th, .admin-table td { padding: 1.5rem 1rem; text-align: left; border-bottom: 1px solid rgba(0, 0, 0, 0.05); }
        .admin-table th { color: #64748b; font-weight: 700; text-transform: uppercase; font-size: 0.85rem; letter-spacing: 1px; }
        .admin-table td { color: var(--slate-800); font-size: 1rem; }
        .admin-table td strong { color: var(--slate-900); font-weight: 700; font-size: 1.1rem; }
        
        .status-badge { padding: 0.4rem 1rem; border-radius: 99px; font-size: 0.75rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; }
        .status-badge.open { background: rgba(16, 185, 129, 0.1); color: var(--emerald); border: 1px solid rgba(16, 185, 129, 0.1); }
        .status-badge.closed { background: rgba(239, 68, 68, 0.1); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.1); }
        
        .actions-cell { display: flex; gap: 1rem; }
        .btn-small { padding: 0.6rem 1.2rem; border-radius: 99px; border: 1.5px solid transparent; cursor: pointer; font-size: 0.8rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; transition: all 0.3s; }
        .btn-success { background: rgba(16, 185, 129, 0.1); color: var(--emerald); border-color: rgba(16, 185, 129, 0.2); }
        .btn-success:hover { background: var(--emerald); color: white; }
        .btn-error { background: rgba(239, 68, 68, 0.1); color: #ef4444; border-color: rgba(239, 68, 68, 0.2); }
        .btn-error:hover { background: #ef4444; color: white; }
      `}</style>
        </div>
    );
};

export default AdminJobManagement;
