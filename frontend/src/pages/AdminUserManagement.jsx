import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const AdminUserManagement = () => {
    const { user } = useContext(AuthContext);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const { data } = await axios.get('http://localhost:5000/api/admin/users', config);
                setUsers(data);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching users');
                setLoading(false);
            }
        };
        fetchUsers();
    }, [user]);

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this user? This cannot be undone.')) return;
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.delete(`http://localhost:5000/api/admin/users/${id}`, config);
            setUsers(users.filter(u => u._id !== id));
            alert('User removed');
        } catch (err) {
            alert(err.response?.data?.message || 'Delete failed');
        }
    };

    const handleToggleStatus = async (id, currentStatus) => {
        const action = currentStatus ? 'deactivate' : 'activate';
        if (!window.confirm(`Are you sure you want to ${action} this user?`)) return;
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const { data } = await axios.put(`http://localhost:5000/api/admin/users/${id}/toggle-status`, {}, config);
            setUsers(users.map(u => u._id === id ? { ...u, isActive: !currentStatus } : u));
            alert(data.message);
        } catch (err) {
            alert(err.response?.data?.message || 'Toggle status failed');
        }
    };

    if (loading) return <div className="container">Loading Users...</div>;

    return (
        <div className="container admin-users-page">
            <div className="page-header glass">
                <h1>User Management</h1>
                <p>Review and moderate all registered users</p>
            </div>

            <div className="users-table-container glass">
                <table className="users-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th>Joined At</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(u => (
                            <tr key={u._id} className={!u.isActive ? 'inactive-row' : ''}>
                                <td><strong>{u.name}</strong></td>
                                <td>{u.email}</td>
                                <td><span className={`role-badge ${u.role}`}>{u.role}</span></td>
                                <td>
                                    <span className={`status-badge ${u.isActive ? 'active' : 'inactive'}`}>
                                        {u.isActive ? 'Active' : 'Inactive'}
                                    </span>
                                </td>
                                <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                                <td>
                                    {u.role !== 'admin' && (
                                        <>
                                            <button
                                                onClick={() => handleToggleStatus(u._id, u.isActive)}
                                                className={`btn-toggle ${u.isActive ? 'btn-deactivate' : 'btn-activate'}`}
                                            >
                                                {u.isActive ? 'Deactivate' : 'Activate'}
                                            </button>
                                            <button onClick={() => handleDelete(u._id)} className="btn-delete">Delete</button>
                                        </>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <style>{`
        .admin-users-page { padding-top: 2rem; padding-bottom: 4rem; }
        .page-header { 
            padding: 3.5rem; margin-bottom: 4rem; border-radius: 2.5rem; 
            background: rgba(255, 255, 255, 0.5) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 40px 100px -20px rgba(15, 23, 42, 0.05);
        }
        .page-header h1 { color: var(--slate-900); font-weight: 800; letter-spacing: -1px; }
        .page-header p { color: #64748b; font-size: 1.1rem; }

        .users-table-container { 
            padding: 2rem; border-radius: 2.5rem; overflow: hidden; 
            background: rgba(255, 255, 255, 0.7) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 20px 40px -10px rgba(15, 23, 42, 0.05);
        }
        .users-table { width: 100%; border-collapse: collapse; }
        .users-table th, .users-table td { padding: 1.5rem 1rem; text-align: left; border-bottom: 1px solid rgba(0, 0, 0, 0.05); }
        .users-table th { color: #64748b; font-weight: 700; text-transform: uppercase; font-size: 0.85rem; letter-spacing: 1px; }
        .users-table td { color: var(--slate-800); font-size: 1rem; }
        .users-table td strong { color: var(--slate-900); font-weight: 700; font-size: 1.1rem; }
        
        .role-badge { padding: 0.4rem 1rem; border-radius: 99px; font-size: 0.75rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; }
        .role-badge.jobseeker { background: rgba(16, 185, 129, 0.1); color: var(--emerald); border: 1px solid rgba(16, 185, 129, 0.2); }
        .role-badge.recruiter { background: rgba(168, 85, 247, 0.1); color: var(--amethyst); border: 1px solid rgba(168, 85, 247, 0.2); }
        .role-badge.admin { background: rgba(15, 23, 42, 0.05); color: var(--slate-900); border: 1px solid rgba(15, 23, 42, 0.1); }
        
        .status-badge { padding: 0.4rem 1rem; border-radius: 99px; font-size: 0.75rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; }
        .status-badge.active { background: rgba(16, 185, 129, 0.1); color: var(--emerald); border: 1px solid rgba(16, 185, 129, 0.1); }
        .status-badge.inactive { background: rgba(239, 68, 68, 0.1); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.1); }
        
        .inactive-row { opacity: 0.6; filter: grayscale(0.5); }
        
        .btn-toggle { padding: 0.6rem 1.2rem; border-radius: 99px; font-weight: 800; cursor: pointer; margin-right: 1rem; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.5px; transition: all 0.3s; border: 1.5px solid transparent; }
        .btn-deactivate { background: rgba(0, 0, 0, 0.02); color: #64748b; border-color: rgba(0, 0, 0, 0.1); }
        .btn-deactivate:hover { background: #64748b; color: white; }
        .btn-activate { background: rgba(16, 185, 129, 0.1); color: var(--emerald); border-color: rgba(16, 185, 129, 0.2); }
        .btn-activate:hover { background: var(--emerald); color: white; }
        
        .btn-delete { color: #ef4444; background: none; border: none; font-weight: 800; cursor: pointer; transition: all 0.3s; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.5px; }
        .btn-delete:hover { transform: scale(1.05); color: #dc2626; }
      `}</style>
        </div>
    );
};

export default AdminUserManagement;
