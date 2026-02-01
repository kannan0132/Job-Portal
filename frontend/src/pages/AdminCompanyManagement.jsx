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
        .admin-companies-page { padding-top: 2rem; }
        .page-header { padding: 2rem; margin-bottom: 2rem; }
        .companies-table-container { padding: 1rem; overflow-x: auto; }
        .companies-table { width: 100%; border-collapse: collapse; }
        .companies-table th, .companies-table td { padding: 1.25rem 1rem; text-align: left; border-bottom: 1px solid #f1f5f9; }
        
        .verify-badge { padding: 0.25rem 0.6rem; border-radius: 4px; font-size: 0.75rem; font-weight: 700; }
        .verify-badge.verified { background: #d1fae5; color: #065f46; }
        .verify-badge.unverified { background: #fee2e2; color: #991b1b; }
        
        .btn-verify, .btn-block { padding: 0.4rem 0.8rem; border: none; border-radius: 4px; font-weight: 600; cursor: pointer; margin-right: 0.5rem; font-size: 0.85rem; }
        .btn-verify { background: #dbeafe; color: #1e40af; }
        .btn-verify:hover { background: #bfdbfe; }
        .btn-block { background: #fef3c7; color: #92400e; }
        .btn-block:hover { background: #fde68a; }
        .btn-block.blocked { background: #fee2e2; color: #991b1b; }
      `}</style>
        </div>
    );
};

export default AdminCompanyManagement;
