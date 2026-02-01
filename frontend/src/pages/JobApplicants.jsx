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
                                <h3>{app.applicant.name}</h3>
                                <p className="email">{app.applicant.email}</p>
                                <div className="bio">{app.applicant.profile?.bio || 'No bio provided'}</div>
                                <div className="skills">
                                    {app.applicant.profile?.skills?.map((skill, i) => (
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
        .applicants-page { padding-top: 2rem; }
        .page-header { padding: 2rem; margin-bottom: 2rem; }
        .applicants-grid { display: grid; gap: 1.5rem; }
        .applicant-card { padding: 2rem; display: flex; justify-content: space-between; align-items: flex-start; }
        .email { color: var(--primary); font-weight: 500; margin-bottom: 0.5rem; }
        .bio { color: var(--gray); margin-bottom: 1rem; font-size: 0.95rem; }
        .skill-tag { display: inline-block; background: #f1f5f9; padding: 0.2rem 0.6rem; border-radius: 4px; font-size: 0.8rem; margin: 0 0.4rem 0.4rem 0; }
        
        .applicant-actions { display: flex; flex-direction: column; align-items: flex-end; gap: 1rem; }
        .status-controls { display: flex; gap: 0.5rem; }
        .btn-small { padding: 0.4rem 0.8rem; font-size: 0.8rem; border-radius: 4px; font-weight: 600; cursor: pointer; border: 1px solid #e2e8f0; background: white; }
        .btn-success { color: white; background: var(--success); border: none; }
        .btn-error { color: white; background: var(--error); border: none; }
        .current-status { margin-top: 0.5rem; font-size: 0.9rem; }
      `}</style>
        </div>
    );
};

export default JobApplicants;
