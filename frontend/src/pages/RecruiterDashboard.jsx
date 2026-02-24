import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const RecruiterDashboard = () => {
    const { user } = useContext(AuthContext);
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const { data } = await axios.get('http://localhost:5000/api/dashboard/recruiter', config);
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
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1>Recruiter Dashboard</h1>
                        <p>Manage your postings and keep track of candidates.</p>
                    </div>
                    <Link to="/post-job" className="btn btn-primary">Post New Job</Link>
                </div>
            </div>

            <div className="stats-grid">
                <div className="stat-card glass">
                    <h3>Active Jobs</h3>
                    <p className="stat-number">{data?.jobsCount || 0}</p>
                    <Link to="/manage-jobs" className="stat-link">Manage current jobs</Link>
                </div>
                <div className="stat-card glass">
                    <h3>Total Applicants</h3>
                    <p className="stat-number">{data?.totalApplicants || 0}</p>
                    <span className="stat-label">Across all jobs</span>
                </div>
                <div className="stat-card glass">
                    <h3>Shortlisted</h3>
                    <p className="stat-number">{data?.shortlistedCount || 0}</p>
                    <span className="stat-label">Candidates to review</span>
                </div>
            </div>

            <div className="dashboard-content">
                <div className="recent-section glass">
                    <h3>Recently Posted Jobs</h3>
                    <div className="recent-list">
                        {data?.recentJobs?.length > 0 ? (
                            data.recentJobs.map(job => (
                                <div key={job._id} className="recent-item">
                                    <div>
                                        <strong>{job.title}</strong>
                                        <p>{job.category} • {job.location}</p>
                                    </div>
                                    <Link to={`/job-applicants/${job._id}`} className="btn-text">View Applicants</Link>
                                </div>
                            ))
                        ) : (
                            <p>No jobs posted yet.</p>
                        )}
                    </div>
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
        
        .btn-text { color: var(--emerald); font-weight: 700; font-size: 1rem; text-decoration: none; transition: all 0.3s; }
        .btn-text:hover { color: var(--amethyst); transform: translateX(5px); }
      `}</style>
        </div>
    );
};

export default RecruiterDashboard;
