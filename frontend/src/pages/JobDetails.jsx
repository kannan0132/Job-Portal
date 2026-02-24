import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const JobDetails = () => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/jobs/${id}`);
                setJob(data);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching job details');
                setLoading(false);
            }
        };
        fetchJob();
    }, [id]);

    const handleApply = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        if (user.role !== 'jobseeker') {
            alert(`You are logged in as a ${user.role}. Only Job Seekers can apply for jobs. Please log out and register as a Job Seeker to test this feature.`);
            return;
        }

        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` },
            };
            await axios.post('http://localhost:5000/api/applications', { jobId: id }, config);
            alert('Application submitted successfully!');
            navigate('/applied-jobs');
        } catch (err) {
            console.error('Detailed Apply Error:', err.response?.data || err.message);
            alert(err.response?.data?.message || 'Failed to apply. Check console for details.');
        }
    };

    const handleSave = async () => {
        if (!user) { navigate('/login'); return; }
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.post(`http://localhost:5000/api/auth/save-job/${id}`, {}, config);
            alert('Job bookmarked!');
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to save job');
        }
    };

    if (loading) return <div className="container">Loading...</div>;
    if (!job) return <div className="container">Job not found</div>;

    return (
        <div className="container job-details-page">
            <div className="job-header glass">
                <div className="header-info">
                    <h1>{job.title}</h1>
                    <p className="company">{job.company}</p>
                    <div className="tags">
                        <span className="tag">{job.jobType}</span>
                        <span className="tag">{job.category}</span>
                        <span className="tag">{job.location}</span>
                        {job.experienceLevel && <span className="tag">{job.experienceLevel}</span>}
                        {job.educationLevel && <span className="tag">{job.educationLevel}</span>}
                    </div>
                </div>
                <div className="header-action">
                    <p className="salary">{job.salary ? `$${job.salary.toLocaleString()}` : 'Negotiable'}</p>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button onClick={handleSave} className="btn-save">Bookmark</button>
                        <button onClick={handleApply} className="btn btn-primary">Apply Now</button>
                    </div>
                </div>
            </div>

            <div className="job-content">
                <section className="glass content-section">
                    <h3>Description</h3>
                    <p>{job.description}</p>
                </section>

                <section className="glass content-section">
                    <h3>Requirements</h3>
                    <ul>
                        {job.requirements.map((req, index) => (
                            <li key={index}>{req}</li>
                        ))}
                    </ul>
                </section>

                {job.benefits && job.benefits.length > 0 && (
                    <section className="glass content-section">
                        <h3>Benefits</h3>
                        <ul>
                            {job.benefits.map((benefit, index) => (
                                <li key={index}>{benefit}</li>
                            ))}
                        </ul>
                    </section>
                )}

                <section className="glass content-section">
                    <h3>Skills Required</h3>
                    <div className="skills-list">
                        {job.skillsRequired.map((skill, index) => (
                            <span key={index} className="skill-badge">{skill}</span>
                        ))}
                    </div>
                </section>
            </div>

            <style>{`
        .job-details-page { padding-top: 2rem; padding-bottom: 5rem; color: var(--slate-800); }
        .job-header { 
            padding: 3.5rem; display: flex; justify-content: space-between; align-items: center; margin-bottom: 3rem; border-radius: 2.5rem; 
            background: rgba(255, 255, 255, 0.5) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 40px 100px -20px rgba(15, 23, 42, 0.05);
        }
        .job-header h1 { color: var(--slate-900); font-weight: 800; letter-spacing: -1px; margin-bottom: 0.5rem; }
        .company { font-size: 1.4rem; color: var(--emerald); font-weight: 700; margin-top: 0.5rem; }
        .tags { display: flex; gap: 0.75rem; margin-top: 1.5rem; flex-wrap: wrap; }
        .tag { background: rgba(16, 185, 129, 0.08); color: var(--emerald); padding: 0.5rem 1rem; border-radius: 99px; font-size: 0.85rem; font-weight: 800; border: 1px solid rgba(16, 185, 129, 0.15); text-transform: uppercase; letter-spacing: 0.5px; }
        .salary { font-size: 1.8rem; font-weight: 900; text-align: right; margin-bottom: 1rem; color: var(--slate-900); }
        .btn-save { background: rgba(168, 85, 247, 0.1); border: 1.5px solid rgba(168, 85, 247, 0.2); color: var(--amethyst); padding: 0.8rem 1.8rem; border-radius: 99px; font-weight: 800; cursor: pointer; transition: all 0.3s; }
        .btn-save:hover { background: var(--amethyst); color: white; transform: translateY(-2px); box-shadow: 0 10px 20px -5px rgba(168, 85, 247, 0.4); }
        
        .job-content { display: grid; gap: 2.5rem; margin-top: 1rem; }
        .content-section { 
            padding: 3rem; border-radius: 2.5rem; 
            background: rgba(255, 255, 255, 0.7) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 20px 40px -10px rgba(15, 23, 42, 0.05);
        }
        .content-section h3 { margin-bottom: 2rem; color: var(--slate-900); border-bottom: 3px solid var(--emerald); display: inline-block; padding-bottom: 0.5rem; font-weight: 800; font-size: 1.6rem; letter-spacing: -0.5px; }
        .content-section p { line-height: 1.8; color: var(--slate-800); white-space: pre-line; font-size: 1.1rem; }
        .content-section ul { padding-left: 1.5rem; color: var(--slate-800); line-height: 2; font-size: 1.1rem; }
        .skills-list { display: flex; flex-wrap: wrap; gap: 0.75rem; }
        .skill-badge { background: rgba(168, 85, 247, 0.1); color: var(--amethyst); padding: 0.6rem 1.25rem; border-radius: 1rem; font-size: 1rem; border: 1px solid rgba(168, 85, 247, 0.15); font-weight: 800; }
      `}</style>
        </div>
    );
};

export default JobDetails;
