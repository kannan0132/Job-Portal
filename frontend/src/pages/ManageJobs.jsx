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
        .manage-jobs-page { padding-top: 2rem; }
        .page-header { padding: 2rem; margin-bottom: 2rem; }
        .jobs-table-container { overflow-x: auto; padding: 1rem; }
        .jobs-table { width: 100%; border-collapse: collapse; }
        .jobs-table th, .jobs-table td { text-align: left; padding: 1.25rem 1rem; border-bottom: 1px solid #f1f5f9; }
        .jobs-table th { color: var(--gray); font-weight: 600; text-transform: uppercase; font-size: 0.8rem; }
        
        .status-badge { padding: 0.25rem 0.75rem; border-radius: 99px; font-size: 0.85rem; font-weight: 600; }
        .status-badge.open { background: #dcfce7; color: #166534; }
        .status-badge.closed { background: #fee2e2; color: #991b1b; }
        
        .actions-cell { display: flex; gap: 1rem; }
        .btn-link { color: var(--primary); font-weight: 600; }
        .btn-delete { background: none; border: none; color: var(--error); font-weight: 600; cursor: pointer; }
      `}</style>
        </div>
    );
};

export default ManageJobs;
