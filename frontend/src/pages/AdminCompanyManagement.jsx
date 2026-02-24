import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const AdminCompanyManagement = () => {
    const { user } = useContext(AuthContext);
    const [companies, setCompanies] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCompanies = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const { data } = await axios.get('http://localhost:5000/api/admin/companies', config);
                setCompanies(data);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching companies');
                setLoading(false);
            }
        };
        fetchCompanies();
    }, [user]);

    const handleVerify = async (id, currentStatus) => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const { data } = await axios.put(`http://localhost:5000/api/admin/companies/${id}/verify`, {}, config);
            setCompanies(companies.map(c => c._id === id ? data.user : c));
            alert(data.message);
        } catch (err) {
            alert('Verification toggle failed');
        }
    };

    const handleBlock = async (id) => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const { data } = await axios.put(`http://localhost:5000/api/admin/companies/${id}/block`, {}, config);
            setCompanies(companies.map(c => c._id === id ? data.user : c));
            alert(data.message);
        } catch (err) {
            alert('Block toggle failed');
        }
    };

    if (loading) return <div className="container">Loading Companies...</div>;

    return (
        <div className="container admin-companies-page">
            <div className="page-header glass">
                <h1>Company Management</h1>
                <p>Verify and manage recruiter companies</p>
            </div>

            <div className="companies-table-container glass">
                <table className="companies-table">
                    <thead>
                        <tr>
                            <th>Company Name</th>
                            <th>Recruiter</th>
                            <th>Email</th>
                            <th>Jobs Posted</th>
                            <th>Verified</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {companies.map(c => (
                            <tr key={c._id}>
                                <td><strong>{c.company?.name || 'N/A'}</strong></td>
                                <td>{c.name}</td>
                                <td>{c.email}</td>
                                <td>{c.jobCount || 0}</td>
                                <td>
                                    <span className={`verify-badge ${c.company?.verified ? 'verified' : 'unverified'}`}>
                                        {c.company?.verified ? '✓ Verified' : '✗ Unverified'}
                                    </span>
                                </td>
                                <td>
                                    <button
                                        onClick={() => handleVerify(c._id, c.company?.verified)}
                                        className="btn-verify"
                                    >
                                        {c.company?.verified ? 'Unverify' : 'Verify'}
                                    </button>
                                    <button
                                        onClick={() => handleBlock(c._id)}
                                        className={`btn-block ${c.company?.blocked ? 'blocked' : ''}`}
                                    >
                                        {c.company?.blocked ? 'Unblock' : 'Block'}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <style>{`
        .admin-companies-page { padding-top: 2rem; padding-bottom: 4rem; }
        .page-header { 
            padding: 3.5rem; margin-bottom: 4rem; border-radius: 2.5rem; 
            background: rgba(255, 255, 255, 0.5) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 40px 100px -20px rgba(15, 23, 42, 0.05);
        }
        .page-header h1 { color: var(--slate-900); font-weight: 800; letter-spacing: -1px; }
        .page-header p { color: #64748b; font-size: 1.1rem; }

        .companies-table-container { 
            padding: 2rem; border-radius: 2.5rem; overflow: hidden; 
            background: rgba(255, 255, 255, 0.7) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 20px 40px -10px rgba(15, 23, 42, 0.05);
        }
        .companies-table { width: 100%; border-collapse: collapse; }
        .companies-table th, .companies-table td { padding: 1.5rem 1rem; text-align: left; border-bottom: 1px solid rgba(0, 0, 0, 0.05); }
        .companies-table th { color: #64748b; font-weight: 700; text-transform: uppercase; font-size: 0.85rem; letter-spacing: 1px; }
        .companies-table td { color: var(--slate-800); font-size: 1rem; }
        .companies-table td strong { color: var(--slate-900); font-weight: 700; font-size: 1.1rem; }
        
        .verify-badge { padding: 0.4rem 1rem; border-radius: 99px; font-size: 0.75rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; }
        .verify-badge.verified { background: rgba(16, 185, 129, 0.1); color: var(--emerald); border: 1px solid rgba(16, 185, 129, 0.1); }
        .verify-badge.unverified { background: rgba(0, 0, 0, 0.02); color: #64748b; border: 1px solid rgba(0, 0, 0, 0.1); }
        
        .btn-verify, .btn-block { padding: 0.6rem 1.2rem; border-radius: 99px; font-weight: 800; cursor: pointer; margin-right: 1rem; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.5px; transition: all 0.3s; border: 1.5px solid transparent; }
        .btn-verify { background: rgba(168, 85, 247, 0.1); color: var(--amethyst); border-color: rgba(168, 85, 247, 0.2); }
        .btn-verify:hover { background: var(--amethyst); color: white; }
        .btn-block { background: rgba(0, 0, 0, 0.02); color: #64748b; border-color: rgba(0, 0, 0, 0.1); }
        .btn-block:hover { background: #64748b; color: white; }
        .btn-block.blocked { background: rgba(239, 68, 68, 0.1); color: #ef4444; border-color: rgba(239, 68, 68, 0.2); }
        .btn-block.blocked:hover { background: #ef4444; color: white; }
      `}</style>
        </div>
    );
};

export default AdminCompanyManagement;
