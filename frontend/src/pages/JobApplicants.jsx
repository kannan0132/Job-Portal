import { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const JobApplicants = () => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const [applicants, setApplicants] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const config = {
                    headers: { Authorization: `Bearer ${user.token}` },
                };
                const { data } = await axios.get(`http://localhost:5000/api/recruiter/jobs/${id}/applicants`, config);
                setApplicants(data);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching applicants');
                setLoading(false);
            }
        };
        if (user) fetchApplicants();
    }, [id, user]);

    const handleStatusUpdate = async (appId, status) => {
        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` },
            };
            await axios.put(`http://localhost:5000/api/recruiter/applications/${appId}`, { status }, config);
            setApplicants(applicants.map(app => app._id === appId ? { ...app, status } : app));
            alert(`Application marked as ${status}`);
        } catch (err) {
            alert('Status update failed');
        }
    };

    if (loading) return <div className="container">Loading...</div>;

    return (
        <div className="container applicants-page">
            <div className="page-header glass">
                <h1>Job Applicants</h1>
                <p>Review and manage candidates for this position</p>
            </div>

            <div className="applicants-grid">
                {applicants.length > 0 ? (
                    applicants.map((app) => (
                        <div key={app._id} className="applicant-card glass">
                            <div className="applicant-info">
                                <h3>{app.applicant?.name || 'Unknown Applicant'}</h3>
                                <p className="email">{app.applicant?.email || 'No email provided'}</p>
                                <div className="bio">{app.applicant?.profile?.bio || 'No bio provided'}</div>
                                <div className="skills">
                                    {app.applicant?.profile?.skills?.map((skill, i) => (
                                        <span key={i} className="skill-tag">{skill}</span>
                                    ))}
                                </div>
                            </div>
                            <div className="applicant-actions">
                                <a href={`http://localhost:5000${app.resume}`} target="_blank" rel="noreferrer" className="btn btn-secondary">View Resume</a>
                                <div className="status-controls">
                                    <button onClick={() => handleStatusUpdate(app._id, 'Reviewed')} className="btn-small">Shortlist</button>
                                    <button onClick={() => handleStatusUpdate(app._id, 'Accepted')} className="btn-small btn-success">Accept</button>
                                    <button onClick={() => handleStatusUpdate(app._id, 'Rejected')} className="btn-small btn-error">Reject</button>
                                </div>
                                <p className="current-status">Status: <strong>{app.status}</strong></p>
                            </div>
                        </div>
                    ))
                ) : (
                    <p>No applicants yet.</p>
                )}
            </div>

            <style>{`
        .applicants-page { padding-top: 2rem; padding-bottom: 4rem; color: var(--slate-800); }
        .page-header { 
            padding: 3rem; margin-bottom: 3rem; border-radius: 2rem; 
            background: rgba(255, 255, 255, 0.5) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 40px 100px -20px rgba(15, 23, 42, 0.05);
        }
        .page-header h1 { color: var(--slate-900); font-weight: 800; letter-spacing: -1px; }
        .page-header p { color: #64748b; font-size: 1.1rem; }

        .applicants-grid { display: grid; gap: 2rem; }
        .applicant-card { 
            padding: 2.5rem; display: flex; justify-content: space-between; align-items: flex-start; border-radius: 2.5rem; transition: all 0.3s ease; 
            background: rgba(255, 255, 255, 0.7) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 20px 40px -10px rgba(15, 23, 42, 0.05);
        }
        .applicant-card:hover { transform: translateY(-5px); border-color: var(--emerald); background: white !important; box-shadow: 0 40px 100px -20px rgba(15, 23, 42, 0.1); }
        .applicant-info h3 { color: var(--slate-900); font-size: 1.5rem; font-weight: 800; margin-bottom: 0.5rem; }
        .email { color: var(--emerald); font-weight: 700; margin-bottom: 1rem; font-size: 1rem; }
        .bio { color: var(--slate-800); margin-bottom: 1.5rem; font-size: 1.05rem; line-height: 1.6; max-width: 600px; }
        .skill-tag { display: inline-block; background: rgba(168, 85, 247, 0.08); color: var(--amethyst); padding: 0.4rem 0.8rem; border-radius: 99px; font-size: 0.85rem; margin: 0 0.6rem 0.6rem 0; font-weight: 800; border: 1px solid rgba(168, 85, 247, 0.1); text-transform: uppercase; letter-spacing: 0.5px; }
        
        .applicant-actions { display: flex; flex-direction: column; align-items: flex-end; gap: 1.5rem; }
        .status-controls { display: flex; gap: 0.75rem; }
        .btn-small { padding: 0.6rem 1.2rem; font-size: 0.85rem; border-radius: 99px; font-weight: 800; cursor: pointer; border: 1.5px solid rgba(0, 0, 0, 0.05); background: rgba(255, 255, 255, 0.8); color: #64748b; transition: all 0.3s; text-transform: uppercase; letter-spacing: 0.5px; }
        .btn-small:hover { border-color: var(--emerald); color: var(--emerald); background: white; }
        .btn-success:hover { background: var(--emerald); color: white; border-color: var(--emerald); box-shadow: 0 0 15px rgba(16, 185, 129, 0.3); }
        .btn-error:hover { background: #ef4444; color: white; border-color: #ef4444; box-shadow: 0 0 15px rgba(239, 68, 68, 0.3); }
        .current-status { margin-top: 0.5rem; font-size: 1rem; color: #64748b; }
        .current-status strong { color: var(--slate-900); font-weight: 800; }
        .btn-secondary { background: linear-gradient(135deg, var(--emerald), var(--amethyst)); color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 99px; font-weight: 800; text-decoration: none; transition: all 0.3s; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem; }
        .btn-secondary:hover { transform: translateY(-2px); box-shadow: 0 10px 20px -5px rgba(16, 185, 129, 0.3); }
      `}</style>
        </div>
    );
};

export default JobApplicants;
