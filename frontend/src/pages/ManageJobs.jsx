import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const ManageJobs = () => {
    const { user } = useContext(AuthContext);
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const config = {
                    headers: { Authorization: `Bearer ${user.token}` },
                };
                const { data } = await axios.get('http://localhost:5000/api/recruiter/jobs', config);
                setJobs(data);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching jobs');
                setLoading(false);
            }
        };
        if (user) fetchJobs();
    }, [user]);

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this job and all its applications?')) return;
        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` },
            };
            await axios.delete(`http://localhost:5000/api/recruiter/jobs/${id}`, config);
            setJobs(jobs.filter(job => job._id !== id));
            alert('Job deleted');
        } catch (err) {
            alert('Delete failed');
        }
    };

    if (loading) return <div className="container">Loading...</div>;

    return (
        <div className="container manage-jobs-page">
            <div className="page-header glass">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1>Manage Job Postings</h1>
                        <p>Track your active jobs and view applicants</p>
                    </div>
                    <Link to="/post-job" className="btn btn-primary">Post New Job</Link>
                </div>
            </div>

            <div className="jobs-table-container glass">
                <table className="jobs-table">
                    <thead>
                        <tr>
                            <th>Job Title</th>
                            <th>Status</th>
                            <th>Created At</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {jobs.length > 0 ? (
                            jobs.map((job) => (
                                <tr key={job._id}>
                                    <td><strong>{job.title}</strong></td>
                                    <td>
                                        <span className={`status-badge ${job.status.toLowerCase()}`}>
                                            {job.status}
                                        </span>
                                    </td>
                                    <td>{new Date(job.createdAt).toLocaleDateString()}</td>
                                    <td className="actions-cell">
                                        <Link to={`/job-applicants/${job._id}`} className="btn-link">View Applicants</Link>
                                        <button onClick={() => handleDelete(job._id)} className="btn-delete">Delete</button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr><td colSpan="4" style={{ textAlign: 'center', padding: '2rem' }}>No jobs posted yet.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>

            <style>{`
        .manage-jobs-page { padding-top: 2rem; padding-bottom: 4rem; color: var(--slate-800); }
        .page-header { 
            padding: 3rem; margin-bottom: 3rem; border-radius: 2rem; 
            background: rgba(255, 255, 255, 0.5) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 40px 100px -20px rgba(15, 23, 42, 0.05);
        }
        .page-header h1 { color: var(--slate-900); font-weight: 800; letter-spacing: -1px; }
        .page-header p { color: #64748b; font-size: 1.1rem; }
        
        .jobs-table-container { 
            padding: 2rem; border-radius: 2.5rem; overflow: hidden; 
            background: rgba(255, 255, 255, 0.7) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 20px 40px -10px rgba(15, 23, 42, 0.05);
        }
        .jobs-table { width: 100%; border-collapse: collapse; }
        .jobs-table th, .jobs-table td { text-align: left; padding: 1.5rem 1rem; border-bottom: 1px solid rgba(0, 0, 0, 0.05); }
        .jobs-table th { color: #64748b; font-weight: 700; text-transform: uppercase; font-size: 0.85rem; letter-spacing: 1px; }
        .jobs-table td { color: var(--slate-800); font-size: 1rem; }
        .jobs-table td strong { color: var(--slate-900); font-weight: 800; font-size: 1.1rem; }
        
        .status-badge { padding: 0.4rem 1rem; border-radius: 99px; font-size: 0.8rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; }
        .status-badge.open { background: rgba(16, 185, 129, 0.08); color: var(--emerald); border: 1px solid rgba(16, 185, 129, 0.1); }
        .status-badge.closed { background: rgba(239, 68, 68, 0.08); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.1); }
        
        .actions-cell { display: flex; gap: 1.5rem; align-items: center; }
        .btn-link { color: var(--emerald); font-weight: 800; text-decoration: none; transition: all 0.3s; font-size: 0.95rem; }
        .btn-link:hover { color: var(--amethyst); }
        .btn-delete { background: none; border: none; color: #ef4444; font-weight: 800; cursor: pointer; transition: all 0.3s; opacity: 0.7; font-size: 0.95rem; }
        .btn-delete:hover { opacity: 1; transform: scale(1.05); color: #dc2626; }
      `}</style>
        </div>
    );
};

export default ManageJobs;
