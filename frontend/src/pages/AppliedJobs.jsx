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
                                    <h3 className="job-title">{app.job.title}</h3>
                                    <p className="company-info">{app.job.company} • {app.job.location}</p>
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
        .applied-jobs-page { padding-top: 2rem; padding-bottom: 4rem; }
        .page-header { padding: 2.5rem; margin-bottom: 3rem; text-align: center; border-radius: 2rem; }
        .page-header h1 { font-size: 2.5rem; color: var(--light); margin-bottom: 0.5rem; }
        .page-header p { color: var(--gray); font-size: 1.1rem; }

        .applications-list { display: grid; gap: 2rem; max-width: 900px; margin: 0 auto; }
        .application-card { padding: 2rem; border-radius: 2rem; display: flex; flex-direction: column; gap: 2rem; transition: transform 0.3s; }
        .application-card:hover { transform: scale(1.02); }

        .app-main-info { display: flex; justify-content: space-between; align-items: flex-start; }
        .job-title { font-size: 1.5rem; color: var(--light); margin-bottom: 0.5rem; }
        .company-info { font-weight: 600; color: var(--primary); font-size: 1rem; }
        .applied-date { color: var(--gray); font-size: 0.85rem; margin-top: 0.5rem; }

        .btn-withdraw { background: #fee2e2; color: #991b1b; border: none; padding: 0.5rem 1rem; border-radius: 8px; font-weight: 600; cursor: pointer; font-size: 0.85rem; }
        .btn-withdraw:hover { background: #fecaca; }

        .tracking-viz { position: relative; padding: 1rem 0; }
        .progress-line { height: 6px; background: #e2e8f0; border-radius: 99px; display: flex; margin-bottom: 1.5rem; position: relative; overflow: hidden; }
        .progress-segment { height: 100%; flex: 1; transition: all 0.5s ease; }
        .progress-segment.active { background: var(--primary); }
        .progress-segment.rejected.active { background: #ef4444; }

        .progress-labels { display: flex; justify-content: space-between; }
        .label { display: flex; flex-direction: column; align-items: center; gap: 0.75rem; color: #94a3b8; font-weight: 600; font-size: 0.85rem; flex: 1; text-align: center; }
        .label.active { color: var(--primary); }
        .label.rejected.active { color: #ef4444; }

        .dot { width: 12px; height: 12px; background: #cbd5e1; border-radius: 50%; transition: all 0.5s; }
        .label.active .dot { background: var(--primary); box-shadow: 0 0 10px var(--primary); transform: scale(1.2); }
        .label.rejected.active .dot { background: #ef4444; box-shadow: 0 0 10px #ef4444; }

        .no-data { padding: 4rem; text-align: center; border-radius: 2rem; }
        .no-data h3 { color: var(--light); margin-bottom: 1rem; }
      `}</style>
        </div>
    );
};

export default AppliedJobs;
