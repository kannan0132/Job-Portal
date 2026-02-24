import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const AdminSettings = () => {
    const { user, setUser } = useContext(AuthContext);
    const [activeTab, setActiveTab] = useState('profile');
    const [profile, setProfile] = useState({ name: user?.name || '', email: user?.email || '' });
    const [password, setPassword] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
    const [settings, setSettings] = useState({});

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const { data } = await axios.get('http://localhost:5000/api/content/settings', config);
            setSettings(data);
        } catch (err) {
            console.error('Error fetching settings');
        }
    };

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const { data } = await axios.put('http://localhost:5000/api/content/settings/admin/profile', profile, config);
            setUser({ ...user, name: data.name, email: data.email });
            localStorage.setItem('user', JSON.stringify({ ...user, name: data.name, email: data.email }));
            alert('Profile updated!');
        } catch (err) {
            alert('Update failed');
        }
    };

    const handleChangePassword = async (e) => {
        e.preventDefault();
        if (password.newPassword !== password.confirmPassword) {
            return alert('Passwords do not match');
        }
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.put('http://localhost:5000/api/content/settings/admin/password', {
                currentPassword: password.currentPassword,
                newPassword: password.newPassword
            }, config);
            setPassword({ currentPassword: '', newPassword: '', confirmPassword: '' });
            alert('Password changed successfully!');
        } catch (err) {
            alert(err.response?.data?.message || 'Password change failed');
        }
    };

    const handleUpdateSettings = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.put('http://localhost:5000/api/content/settings', settings, config);
            alert('Settings updated!');
        } catch (err) {
            alert('Update failed');
        }
    };

    return (
        <div className="container admin-settings-page">
            <div className="page-header glass">
                <h1>System Settings</h1>
                <p>Manage admin profile and site configuration</p>
            </div>

            <div className="tabs glass">
                <button className={activeTab === 'profile' ? 'active' : ''} onClick={() => setActiveTab('profile')}>
                    Profile
                </button>
                <button className={activeTab === 'password' ? 'active' : ''} onClick={() => setActiveTab('password')}>
                    Password
                </button>
                <button className={activeTab === 'site' ? 'active' : ''} onClick={() => setActiveTab('site')}>
                    Site Settings
                </button>
            </div>

            {activeTab === 'profile' && (
                <div className="settings-section glass">
                    <h3>Admin Profile</h3>
                    <form onSubmit={handleUpdateProfile} className="settings-form">
                        <div className="form-group">
                            <label>Name</label>
                            <input
                                type="text"
                                value={profile.name}
                                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                value={profile.email}
                                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                                required
                            />
                        </div>
                        <button type="submit" className="btn btn-primary">Update Profile</button>
                    </form>
                </div>
            )}

            {activeTab === 'password' && (
                <div className="settings-section glass">
                    <h3>Change Password</h3>
                    <form onSubmit={handleChangePassword} className="settings-form">
                        <div className="form-group">
                            <label>Current Password</label>
                            <input
                                type="password"
                                value={password.currentPassword}
                                onChange={(e) => setPassword({ ...password, currentPassword: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>New Password</label>
                            <input
                                type="password"
                                value={password.newPassword}
                                onChange={(e) => setPassword({ ...password, newPassword: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Confirm New Password</label>
                            <input
                                type="password"
                                value={password.confirmPassword}
                                onChange={(e) => setPassword({ ...password, confirmPassword: e.target.value })}
                                required
                            />
                        </div>
                        <button type="submit" className="btn btn-primary">Change Password</button>
                    </form>
                </div>
            )}

            {activeTab === 'site' && (
                <div className="settings-section glass">
                    <h3>Site Configuration</h3>
                    <form onSubmit={handleUpdateSettings} className="settings-form">
                        <div className="form-group">
                            <label>Site Name</label>
                            <input
                                type="text"
                                value={settings.siteName || ''}
                                onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                            />
                        </div>
                        <div className="form-group">
                            <label>Contact Email</label>
                            <input
                                type="email"
                                value={settings.contactEmail || ''}
                                onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                            />
                        </div>
                        <div className="form-group checkbox-group">
                            <label>
                                <input
                                    type="checkbox"
                                    checked={settings.maintenanceMode || false}
                                    onChange={(e) => setSettings({ ...settings, maintenanceMode: e.target.checked })}
                                />
                                Maintenance Mode
                            </label>
                        </div>
                        <div className="form-group checkbox-group">
                            <label>
                                <input
                                    type="checkbox"
                                    checked={settings.registrationEnabled !== false}
                                    onChange={(e) => setSettings({ ...settings, registrationEnabled: e.target.checked })}
                                />
                                Enable User Registration
                            </label>
                        </div>
                        <div className="form-group checkbox-group">
                            <label>
                                <input
                                    type="checkbox"
                                    checked={settings.jobPostingEnabled !== false}
                                    onChange={(e) => setSettings({ ...settings, jobPostingEnabled: e.target.checked })}
                                />
                                Enable Job Posting
                            </label>
                        </div>
                        <button type="submit" className="btn btn-primary">Save Settings</button>
                    </form>
                </div>
            )}

            <style>{`
        .admin-settings-page { padding-top: 2rem; padding-bottom: 4rem; }
        .page-header { 
            padding: 3.5rem; margin-bottom: 4rem; border-radius: 2.5rem; 
            background: rgba(255, 255, 255, 0.5) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 40px 100px -20px rgba(15, 23, 42, 0.05);
        }
        .page-header h1 { color: var(--slate-900); font-weight: 800; letter-spacing: -1px; }
        .page-header p { color: #64748b; font-size: 1.1rem; }

        .tabs { display: flex; gap: 1.5rem; padding: 1rem; margin-bottom: 3rem; background: rgba(255, 255, 255, 0.7) !important; border-radius: 99px; max-width: fit-content; border: 1px solid rgba(0, 0, 0, 0.05); box-shadow: 0 10px 20px -5px rgba(15, 23, 42, 0.05); }
        .tabs button { padding: 1rem 2.5rem; border: none; background: transparent; color: #64748b; border-radius: 99px; cursor: pointer; font-weight: 800; font-size: 0.95rem; text-transform: uppercase; letter-spacing: 1px; transition: all 0.3s; }
        .tabs button.active { background: var(--emerald); color: white; box-shadow: 0 10px 20px -10px rgba(16, 185, 129, 0.5); }
        .tabs button:not(.active):hover { color: var(--emerald); background: rgba(16, 185, 129, 0.05); }

        .settings-section { 
            padding: 3rem; border-radius: 3rem; 
            background: rgba(255, 255, 255, 0.7) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 20px 40px -10px rgba(15, 23, 42, 0.05);
        }
        .settings-section h3 { margin-bottom: 2.5rem; color: var(--slate-900); font-weight: 800; font-size: 1.6rem; letter-spacing: -0.5px; border-bottom: 3px solid var(--emerald); display: inline-block; padding-bottom: 0.5rem; }
        
        .settings-form { max-width: 600px; }
        .form-group { margin-bottom: 2rem; }
        label { display: block; margin-bottom: 0.8rem; font-weight: 700; color: #64748b; font-size: 0.95rem; text-transform: uppercase; letter-spacing: 0.5px; }
        
        input[type="text"], input[type="email"], input[type="password"] { 
            width: 100%; 
            padding: 1.1rem; 
            border: 1px solid rgba(0, 0, 0, 0.05); 
            border-radius: 1.2rem; 
            background: rgba(255, 255, 255, 0.8); 
            color: var(--slate-800); 
            font-size: 1rem;
            transition: all 0.3s ease;
        }
        input:focus {
            outline: none;
            border-color: var(--emerald);
            background: white;
            box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.08);
        }

        .checkbox-group { display: flex; flex-direction: column; gap: 1.25rem; margin-top: 1rem; }
        .checkbox-group label { display: flex; align-items: center; gap: 1rem; cursor: pointer; text-transform: none; font-size: 1.05rem; color: var(--slate-800); }
        .checkbox-group input[type="checkbox"] { width: 22px; height: 22px; cursor: pointer; accent-color: var(--emerald); }
        
        .btn-primary { padding: 1.1rem 2.5rem; font-weight: 800; border-radius: 99px; font-size: 1rem; margin-top: 1rem; }
      `}</style>
        </div>
    );
};

export default AdminSettings;
