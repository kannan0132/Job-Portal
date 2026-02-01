import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

const Profile = () => {
    const { user } = useContext(AuthContext);
    const [profileData, setProfileData] = useState({
        name: '',
        email: '',
        bio: '',
        skills: '',
        experience: [],
        education: [],
    });
    const [resume, setResume] = useState(null);

    useEffect(() => {
        if (user) {
            setProfileData({
                name: user.name,
                email: user.email,
                bio: user.profile?.bio || '',
                skills: user.profile?.skills?.join(', ') || '',
                experience: user.profile?.experience || [],
                education: user.profile?.education || [],
            });
        }
    }, [user]);

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` },
            };
            const data = {
                ...profileData,
                skills: profileData.skills.split(',').map(s => s.trim()),
            };
            await axios.put('http://localhost:5000/api/auth/profile', data, config);
            alert('Profile updated successfully');
        } catch (err) {
            alert('Update failed');
        }
    };

    const handleResumeUpload = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('resume', resume);
        try {
            const config = {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: `Bearer ${user.token}`,
                },
            };
            await axios.post('http://localhost:5000/api/auth/resume', formData, config);
            alert('Resume uploaded');
        } catch (err) {
            alert('Upload failed');
        }
    };

    if (!user) return <div className="container">Please login.</div>;

    return (
        <div className="container profile-page">
            <div className="profile-header glass">
                <h1>My Profile</h1>
                <p>Manage your account and professional details</p>
            </div>

            <div className="profile-grid">
                <section className="glass profile-section">
                    <h3>Personal Info</h3>
                    <form onSubmit={handleUpdate}>
                        <div className="form-group">
                            <label>Name</label>
                            <input value={profileData.name} onChange={(e) => setProfileData({ ...profileData, name: e.target.value })} />
                        </div>
                        <div className="form-group">
                            <label>Bio</label>
                            <textarea value={profileData.bio} onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })} />
                        </div>
                        <div className="form-group">
                            <label>Skills (comma separated)</label>
                            <input value={profileData.skills} onChange={(e) => setProfileData({ ...profileData, skills: e.target.value })} />
                        </div>
                        <button className="btn btn-primary">Save Changes</button>
                    </form>
                </section>

                {user.role === 'jobseeker' && (
                    <section className="glass profile-section">
                        <h3>Resume Management</h3>
                        <form onSubmit={handleResumeUpload}>
                            <div className="form-group">
                                <label>Upload Resume (PDF)</label>
                                <input type="file" accept=".pdf" onChange={(e) => setResume(e.target.files[0])} />
                            </div>
                            <button className="btn btn-primary">Upload PDF</button>
                        </form>
                        {user.profile?.resume && (
                            <div style={{ marginTop: '1rem' }}>
                                <a href={`http://localhost:5000${user.profile.resume}`} target="_blank" rel="noreferrer" className="btn btn-secondary">View Current Resume</a>
                            </div>
                        )}
                    </section>
                )}
            </div>

            <style>{`
        .profile-page { padding-top: 2rem; }
        .profile-header { padding: 2rem; margin-bottom: 2rem; }
        .profile-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
        .profile-section { padding: 2rem; }
        .profile-section h3 { margin-bottom: 1.5rem; color: var(--primary); }
        .form-group { margin-bottom: 1rem; }
        input, textarea { width: 100%; padding: 0.75rem; border-radius: 0.5rem; border: 1px solid #e2e8f0; }
        textarea { height: 100px; resize: none; }
      `}</style>
        </div>
    );
};

export default Profile;
