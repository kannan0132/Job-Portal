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
        .admin-settings-page { padding-top: 2rem; }
        .page-header { padding: 2rem; margin-bottom: 2rem; }
        .tabs { display: flex; gap: 1rem; padding: 1rem; margin-bottom: 2rem; }
        .tabs button { padding: 0.75rem 1.5rem; border: none; background: rgba(255,255,255,0.1); color: white; border-radius: 0.5rem; cursor: pointer; font-weight: 600; }
        .tabs button.active { background: var(--primary); }
        .settings-section { padding: 2rem; }
        .settings-form { max-width: 500px; }
        .form-group { margin-bottom: 1.5rem; }
        .form-group label { display: block; margin-bottom: 0.5rem; font-weight: 600; color: #cbd5e1; }
        .form-group input[type="text"], .form-group input[type="email"], .form-group input[type="password"] { 
            width: 100%; 
            padding: 0.75rem; 
            border: 1px solid rgba(255,255,255,0.2); 
            border-radius: 0.5rem; 
            background: rgba(30,41,59,0.6); 
            color: white; 
        }
        .checkbox-group label { display: flex; align-items: center; gap: 0.5rem; cursor: pointer; }
        .checkbox-group input[type="checkbox"] { width: auto; cursor: pointer; }
      `}</style>
        </div>
    );
};

export default AdminSettings;
