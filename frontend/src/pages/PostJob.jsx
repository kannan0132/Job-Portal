import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const PostJob = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        company: '',
        location: '',
        description: '',
        requirements: '',
        salary: '',
        jobType: 'Full-time',
        category: '',
        skillsRequired: '',
        experienceLevel: '',
        educationLevel: '',
        benefits: '',
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` },
            };
            const data = {
                ...formData,
                requirements: formData.requirements.split('\n').filter(r => r.trim() !== ''),
                benefits: formData.benefits.split('\n').filter(r => r.trim() !== ''),
                skillsRequired: formData.skillsRequired.split(',').map(s => s.trim()),
                salary: Number(formData.salary),
            };
            await axios.post('http://localhost:5000/api/recruiter/jobs', data, config);
            alert('Job posted successfully!');
            navigate('/manage-jobs');
        } catch (err) {
            alert('Failed to post job');
        }
    };

    return (
        <div className="container post-job-page">
            <div className="page-header glass">
                <h1>Post a New Job</h1>
                <p>Fill in the details to find the best candidates</p>
            </div>

            <form onSubmit={handleSubmit} className="post-job-form glass">
                <div className="form-grid">
                    <div className="form-group">
                        <label>Job Title</label>
                        <input required value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} placeholder="e.g. Senior Frontend Developer" />
                    </div>
                    <div className="form-group">
                        <label>Company Name</label>
                        <input required value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} placeholder="e.g. Tech Corp" />
                    </div>
                    <div className="form-group">
                        <label>Location</label>
                        <input required value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} placeholder="e.g. Remote or City, Country" />
                    </div>
                    <div className="form-group">
                        <label>Salary (Annual USD)</label>
                        <input type="number" value={formData.salary} onChange={(e) => setFormData({ ...formData, salary: e.target.value })} placeholder="e.g. 120000" />
                    </div>
                    <div className="form-group">
                        <label>Job Type</label>
                        <select value={formData.jobType} onChange={(e) => setFormData({ ...formData, jobType: e.target.value })}>
                            <option value="Full-time">Full-time</option>
                            <option value="Part-time">Part-time</option>
                            <option value="Contract">Contract</option>
                            <option value="Internship">Internship</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Category</label>
                        <input required value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} placeholder="e.g. Engineering" />
                    </div>
                    <div className="form-group">
                        <label>Experience Level</label>
                        <input value={formData.experienceLevel} onChange={(e) => setFormData({ ...formData, experienceLevel: e.target.value })} placeholder="e.g. 3-5 Years" />
                    </div>
                    <div className="form-group">
                        <label>Education Level</label>
                        <input value={formData.educationLevel} onChange={(e) => setFormData({ ...formData, educationLevel: e.target.value })} placeholder="e.g. Bachelor's Degree" />
                    </div>
                </div>

                <div className="form-group full-width">
                    <label>Skills Required (comma separated)</label>
                    <input required value={formData.skillsRequired} onChange={(e) => setFormData({ ...formData, skillsRequired: e.target.value })} placeholder="React, Node.js, TypeScript" />
                </div>

                <div className="form-group full-width">
                    <label>Job Description</label>
                    <textarea required value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows="5"></textarea>
                </div>

                <div className="form-group full-width">
                    <label>Requirements (one per line)</label>
                    <textarea required value={formData.requirements} onChange={(e) => setFormData({ ...formData, requirements: e.target.value })} rows="5"></textarea>
                </div>

                <div className="form-group full-width">
                    <label>Benefits (one per line)</label>
                    <textarea value={formData.benefits} onChange={(e) => setFormData({ ...formData, benefits: e.target.value })} rows="3" placeholder="e.g. Health Insurance&#10;Remote Work"></textarea>
                </div>

                <button type="submit" className="btn btn-primary">Post Job Opening</button>
            </form>

            <style>{`
        .post-job-page { padding-top: 2rem; }
        .page-header { padding: 2rem; margin-bottom: 2rem; }
        .post-job-form { padding: 2.5rem; }
        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 1.5rem; }
        .form-group { margin-bottom: 1.25rem; }
        .full-width { grid-column: span 2; }
        label { display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--dark); }
        input, select, textarea { width: 100%; padding: 0.85rem; border: 1px solid #e2e8f0; border-radius: 0.5rem; font-size: 1rem; }
      `}</style>
        </div>
    );
};

export default PostJob;
