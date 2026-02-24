import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const AppliedJobs = () => {
    const { user } = useContext(AuthContext);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchApplications = async () => {
            try {
                const config = {
                    headers: { Authorization: `Bearer ${user.token}` },
                };
                const { data } = await axios.get('http://localhost:5000/api/applications/my', config);
                setApplications(data);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching applications');
                setLoading(false);
            }
        };
        if (user) fetchApplications();
    }, [user]);

    const handleWithdraw = async (id) => {
        if (!window.confirm('Are you sure you want to withdraw this application?')) return;
        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` },
            };
            await axios.delete(`http://localhost:5000/api/applications/${id}`, config);
            setApplications(applications.filter(app => app._id !== id));
            alert('Application withdrawn');
        } catch (err) {
            alert('Withdraw failed');
        }
    };

    const getStatusStep = (status) => {
        switch (status) {
            case 'Pending': return 1;
            case 'Reviewed': return 2;
            case 'Accepted':
            case 'Rejected': return 3;
            default: return 1;
        }
    };

    if (loading) return <div className="container">Loading Tracking Dashboard...</div>;

    return (
        <div className="container applied-jobs-page">
            <div className="page-header glass">
                <h1>Track Your Progress</h1>
                <p>Stay updated on your journey with every application.</p>
            </div>

            <div className="applications-list">
                {applications.length > 0 ? (
                    applications.map((app) => (
                        <div key={app._id} className="application-card glass">
                            <div className="app-main-info">
                                <div>
                                    <h3 className="job-title">{app.job?.title || 'Job no longer available'}</h3>
                                    {app.job && (
                                        <p className="company-info">{app.job.company} • {app.job.location}</p>
                                    )}
                                    <p className="applied-date">Applied on {new Date(app.appliedAt).toLocaleDateString()}</p>
                                </div>
                                <div className="app-actions">
                                    <button onClick={() => handleWithdraw(app._id)} className="btn-withdraw">Withdraw Application</button>
                                </div>
                            </div>

                            <div className="tracking-viz">
                                <div className="progress-line">
                                    <div className={`progress-segment s1 ${getStatusStep(app.status) >= 1 ? 'active' : ''}`}></div>
                                    <div className={`progress-segment s2 ${getStatusStep(app.status) >= 2 ? 'active' : ''}`}></div>
                                    <div className={`progress-segment s3 ${getStatusStep(app.status) >= 3 ? 'active' : ''} ${app.status === 'Rejected' ? 'rejected' : ''}`}></div>
                                </div>
                                <div className="progress-labels">
                                    <div className={`label ${getStatusStep(app.status) >= 1 ? 'active' : ''}`}>
                                        <span className="dot"></span>
                                        Applied
                                    </div>
                                    <div className={`label ${getStatusStep(app.status) >= 2 ? 'active' : ''}`}>
                                        <span className="dot"></span>
                                        Reviewed
                                    </div>
                                    <div className={`label ${getStatusStep(app.status) >= 3 ? 'active' : ''} ${app.status === 'Rejected' ? 'rejected' : ''}`}>
                                        <span className="dot"></span>
                                        {app.status === 'Rejected' ? 'Rejected' : app.status === 'Accepted' ? 'Accepted' : 'Final Decision'}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="no-data glass">
                        <h3>No applications tracked yet.</h3>
                        <p>Start your journey by applying to some jobs!</p>
                    </div>
                )}
            </div>

            <style>{`
        .applied-jobs-page { padding-top: 2rem; padding-bottom: 4rem; color: var(--slate-800); }
        .page-header { 
            padding: 3rem; margin-bottom: 3rem; text-align: center; border-radius: 2.5rem; 
            background: rgba(255, 255, 255, 0.5) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 40px 100px -20px rgba(15, 23, 42, 0.05);
        }
        .page-header h1 { font-size: 2.8rem; color: var(--slate-900); margin-bottom: 0.5rem; font-weight: 800; letter-spacing: -1px; }
        .page-header p { color: #64748b; font-size: 1.1rem; }

        .applications-list { display: grid; gap: 2.5rem; max-width: 1000px; margin: 0 auto; }
        .application-card { 
            padding: 2.5rem; border-radius: 2.5rem; display: flex; flex-direction: column; gap: 2.5rem; transition: all 0.3s ease; 
            background: rgba(255, 255, 255, 0.7) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 20px 40px -10px rgba(15, 23, 42, 0.05);
        }
        .application-card:hover { transform: translateY(-5px); border-color: var(--emerald); background: white !important; box-shadow: 0 40px 100px -20px rgba(15, 23, 42, 0.1); }

        .app-main-info { display: flex; justify-content: space-between; align-items: flex-start; }
        .job-title { font-size: 1.6rem; color: var(--slate-900); margin-bottom: 0.5rem; font-weight: 800; }
        .company-info { font-weight: 700; color: var(--emerald); font-size: 1.1rem; }
        .applied-date { color: #64748b; font-size: 0.9rem; margin-top: 0.5rem; font-weight: 500; }

        .btn-withdraw { background: rgba(239, 64, 64, 0.1); color: #ef4444; border: 1.5px solid rgba(239, 64, 64, 0.2); padding: 0.6rem 1.2rem; border-radius: 99px; font-weight: 700; cursor: pointer; font-size: 0.85rem; transition: all 0.3s; }
        .btn-withdraw:hover { background: #ef4444; color: white; border-color: #ef4444; }

        .tracking-viz { position: relative; padding: 1rem 0; }
        .progress-line { height: 10px; background: rgba(0, 0, 0, 0.05); border-radius: 99px; display: flex; margin-bottom: 2rem; position: relative; overflow: hidden; border: 1px solid rgba(0, 0, 0, 0.05); }
        .progress-segment { height: 100%; flex: 1; transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1); }
        .progress-segment.active { background: linear-gradient(90deg, var(--emerald), var(--amethyst)); }
        .progress-segment.rejected.active { background: #ef4444; }

        .progress-labels { display: flex; justify-content: space-between; }
        .label { display: flex; flex-direction: column; align-items: center; gap: 1rem; color: #64748b; font-weight: 700; font-size: 0.9rem; flex: 1; text-align: center; text-transform: uppercase; letter-spacing: 1px; }
        .label.active { color: var(--emerald); }
        .label.rejected.active { color: #ef4444; }

        .dot { width: 14px; height: 14px; background: rgba(0, 0, 0, 0.1); border-radius: 50%; border: 2px solid rgba(0, 0, 0, 0.1); transition: all 0.5s; }
        .label.active .dot { background: var(--emerald); border-color: transparent; box-shadow: 0 0 15px rgba(16, 185, 129, 0.3); transform: scale(1.3); }
        .label.rejected.active .dot { background: #ef4444; box-shadow: 0 0 15px rgba(239, 68, 68, 0.3); }

        .no-data { 
            padding: 5rem; text-align: center; border-radius: 3rem; 
            background: rgba(255, 255, 255, 0.7) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
        }
        .no-data h3 { color: var(--slate-900); margin-bottom: 1rem; font-size: 1.8rem; font-weight: 800; }
        .no-data p { color: #64748b; font-size: 1.1rem; }
      `}</style>
        </div>
    );
};

export default AppliedJobs;
