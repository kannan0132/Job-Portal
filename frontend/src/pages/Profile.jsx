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
        .profile-page { padding-top: 2rem; padding-bottom: 4rem; color: var(--slate-800); }
        .profile-header { 
            padding: 3rem; margin-bottom: 3rem; border-radius: 2rem; 
            background: rgba(255, 255, 255, 0.5) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 40px 100px -20px rgba(15, 23, 42, 0.05);
        }
        .profile-header h1 { color: var(--slate-900); font-weight: 800; letter-spacing: -1px; }
        .profile-header p { color: #64748b; font-size: 1.1rem; }

        .profile-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2.5rem; }
        .profile-section { 
            padding: 3rem; border-radius: 2.5rem; 
            background: rgba(255, 255, 255, 0.7) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 20px 40px -10px rgba(15, 23, 42, 0.05);
        }
        .profile-section h3 { margin-bottom: 2rem; color: var(--slate-900); font-weight: 800; font-size: 1.6rem; border-bottom: 3px solid var(--emerald); display: inline-block; padding-bottom: 0.5rem; }
        
        .form-group { margin-bottom: 1.75rem; }
        label { display: block; margin-bottom: 0.8rem; font-weight: 700; color: #64748b; font-size: 0.95rem; text-transform: uppercase; letter-spacing: 0.5px; }
        input, textarea { 
          width: 100%; 
          padding: 1.1rem; 
          border: 1px solid rgba(0, 0, 0, 0.05); 
          border-radius: 1rem; 
          background: rgba(255, 255, 255, 0.8); 
          color: var(--slate-900); 
          font-size: 1rem;
          transition: all 0.3s ease;
        }
        input:focus, textarea:focus {
          outline: none;
          border-color: var(--emerald);
          background: white;
          box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.08);
        }
        textarea { height: 120px; resize: none; line-height: 1.6; }
        
        .btn-primary { 
          padding: 1.1rem 2.5rem; 
          font-weight: 800; 
          border-radius: 99px; 
          font-size: 1rem;
        }
        .btn-secondary {
          background: rgba(168, 85, 247, 0.1);
          border: 1.5px solid rgba(168, 85, 247, 0.2);
          color: var(--amethyst);
          padding: 1rem 2rem;
          border-radius: 99px;
          font-weight: 800;
          transition: all 0.3s;
          display: inline-block;
          text-decoration: none;
          text-align: center;
        }
        .btn-secondary:hover {
          background: var(--amethyst);
          color: white;
          transform: translateY(-2px);
          box-shadow: 0 10px 20px -5px rgba(168, 85, 247, 0.4);
        }
      `}</style>
        </div>
    );
};

export default Profile;
