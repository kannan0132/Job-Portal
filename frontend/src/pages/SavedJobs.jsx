import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const SavedJobs = () => {
    const { user } = useContext(AuthContext);
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSavedJobs = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const { data } = await axios.get('http://localhost:5000/api/auth/saved-jobs', config);
                setJobs(data);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching saved jobs');
                setLoading(false);
            }
        };
        if (user) fetchSavedJobs();
    }, [user]);

    const handleRemove = async (id) => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.delete(`http://localhost:5000/api/auth/save-job/${id}`, config);
            setJobs(jobs.filter(job => job._id !== id));
        } catch (err) {
            alert('Failed to remove job');
        }
    };

    if (loading) return <div className="container">Loading saved jobs...</div>;

    return (
        <div className="container saved-jobs-page">
            <div className="page-header glass">
                <h1>Saved Jobs</h1>
                <p>Your bookmarked opportunities</p>
            </div>

            <div className="jobs-grid">
                {jobs.length > 0 ? (
                    jobs.filter(job => job !== null).map((job) => (
                        <div key={job._id} className="job-card glass">
                            <h3>{job.title || 'Untitled Job'}</h3>
                            <p className="company">{job.company || 'Unknown Company'}</p>
                            <p className="location">{job.location || 'Unknown Location'}</p>
                            <div className="job-actions">
                                <Link to={`/jobs/${job._id}`} className="btn-link">View Details</Link>
                                <button onClick={() => handleRemove(job._id)} className="btn-remove">Remove</button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p>No saved jobs yet.</p>
                )}
            </div>

            <style>{`
        .saved-jobs-page { padding-top: 2rem; padding-bottom: 4rem; color: var(--slate-800); }
        .page-header { 
            padding: 3rem; margin-bottom: 3rem; border-radius: 2rem; 
            background: rgba(255, 255, 255, 0.5) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 40px 100px -20px rgba(15, 23, 42, 0.05);
        }
        .page-header h1 { color: var(--slate-900); font-weight: 800; letter-spacing: -1px; }
        .page-header p { color: #64748b; font-size: 1.1rem; }

        .jobs-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 2rem; }
        .job-card { 
            padding: 2.5rem; border-radius: 2.5rem; transition: all 0.3s ease; 
            background: rgba(255, 255, 255, 0.7) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 20px 40px -10px rgba(15, 23, 42, 0.05);
        }
        .job-card:hover { transform: translateY(-5px); border-color: var(--emerald); background: white !important; box-shadow: 0 40px 100px -20px rgba(15, 23, 42, 0.1); }
        .job-card h3 { color: var(--slate-900); font-size: 1.4rem; font-weight: 800; margin-bottom: 0.5rem; }
        .company { color: var(--emerald); font-weight: 700; font-size: 1.1rem; margin-bottom: 0.25rem; }
        .location { color: #64748b; font-size: 0.95rem; margin-bottom: 2rem; font-weight: 500; }
        
        .job-actions { display: flex; justify-content: space-between; align-items: center; }
        .btn-link { font-weight: 800; color: var(--emerald); text-decoration: none; font-size: 0.95rem; text-transform: uppercase; letter-spacing: 0.5px; transition: all 0.3s; }
        .btn-link:hover { color: var(--amethyst); }
        .btn-remove { background: none; border: none; color: #ef4444; cursor: pointer; font-weight: 700; font-size: 0.9rem; opacity: 0.7; transition: all 0.3s; }
        .btn-remove:hover { opacity: 1; transform: scale(1.05); color: #dc2626; }
      `}</style>
        </div>
    );
};

export default SavedJobs;
