
import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import {
    LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const { data } = await axios.get('http://localhost:5000/api/admin/analytics', config);
                setStats(data);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching admin data', err);
                setLoading(false);
            }
        };
        fetchAnalytics();
    }, [user]);

    if (loading) return <div className="container" style={{ paddingTop: '6rem', color: 'white' }}>Loading Admin Panel...</div>;
    if (!stats) return <div className="container" style={{ paddingTop: '6rem', color: 'white' }}>Error loading data.</div>;

    const { systemHealth, userActivity, applicationTracking, jobAnalytics, companyActivity, monthlyActivity } = stats;

    // Data for charts
    const appStatusData = [
        { name: 'Pending', value: applicationTracking.status.pending, color: '#fbbf24' },
        { name: 'Shortlisted', value: applicationTracking.status.shortlisted, color: '#60a5fa' },
        { name: 'Rejected', value: applicationTracking.status.rejected, color: '#ef4444' },
        { name: 'Hired', value: applicationTracking.status.hired, color: '#22c55e' },
    ];

    return (
        <div className="container admin-dashboard">
            <div className="admin-header glass">
                <h1>Admin Control Center</h1>
                <p>System-wide monitoring and management</p>

                <div className="quick-actions">
                    <Link to="/admin/users" className="quick-btn">Manage Users</Link>
                    <Link to="/admin/jobs" className="quick-btn">Manage Jobs</Link>
                    <Link to="/admin/companies" className="quick-btn">Companies</Link>
                </div>
            </div>

            {/* 6. System Health & Summary Cards */}
            <h2 className="section-title">System Health</h2>
            <div className="stats-grid">
                <div className="stat-card glass">
                    <div className="icon">👤</div>
                    <h3>Total Users</h3>
                    <p className="stat-number">{systemHealth.totalUsers}</p>
                </div>
                <div className="stat-card glass">
                    <div className="icon">🟢</div>
                    <h3>Active Now</h3>
                    <p className="stat-number">{systemHealth.activeUsers}</p>
                    <span className="stat-label">Verified Accounts</span>
                </div>
                <div className="stat-card glass">
                    <div className="icon">💼</div>
                    <h3>Total Jobs</h3>
                    <p className="stat-number">{systemHealth.totalJobs}</p>
                </div>
                <div className="stat-card glass">
                    <div className="icon">📄</div>
                    <h3>Applications</h3>
                    <p className="stat-number">{systemHealth.totalApplications}</p>
                </div>
                <div className="stat-card glass">
                    <div className="icon">🏢</div>
                    <h3>Companies</h3>
                    <p className="stat-number">{systemHealth.totalCompanies}</p>
                </div>
            </div>

            <div className="dashboard-grid">
                {/* 1. User Activity Module */}
                <div className="dashboard-module glass">
                    <h3>1️⃣ User Activity</h3>
                    <div className="module-content">
                        <div className="info-row">
                            <span>New Today:</span>
                            <strong>{userActivity.newToday}</strong>
                        </div>
                        <div className="info-row">
                            <span>New This Month:</span>
                            <strong>{userActivity.newThisMonth}</strong>
                        </div>
                        <div className="role-breakdown">
                            <div className="role-item">
                                <span className="label">Seekers</span>
                                <span className="value">{userActivity.breakdown.seekerCount}</span>
                            </div>
                            <div className="role-item">
                                <span className="label">Recruiters</span>
                                <span className="value">{userActivity.breakdown.recruiterCount}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. Job Application Tracking Module */}
                <div className="dashboard-module glass">
                    <h3>2️⃣ Application Tracking</h3>
                    <div className="chart-container" style={{ height: '200px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={appStatusData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                                <XAxis dataKey="name" stroke="#cbd5e1" fontSize={12} />
                                <YAxis stroke="#cbd5e1" />
                                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
                                <Bar dataKey="value" fill="#8884d8">
                                    {appStatusData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* 3. Job Posting Analytics Module */}
                <div className="dashboard-module glass">
                    <h3>3️⃣ Job Analytics</h3>
                    <div className="module-content">
                        <div className="info-row">
                            <span>Active Jobs:</span>
                            <strong className="text-green">{jobAnalytics.active}</strong>
                        </div>
                        <div className="info-row">
                            <span>Expired/Closed:</span>
                            <strong className="text-red">{jobAnalytics.expired}</strong>
                        </div>
                        <div className="info-row">
                            <span>Posted Today:</span>
                            <strong>{jobAnalytics.newToday}</strong>
                        </div>
                        <h4>Top Categories</h4>
                        <ul className="top-list">
                            {jobAnalytics.topCategories.map((cat, i) => (
                                <li key={i}>{cat._id} <span className="count">({cat.count})</span></li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* 4. Company Activity Module */}
                <div className="dashboard-module glass">
                    <h3>4️⃣ Company Activity</h3>
                    <div className="module-content">
                        <div className="info-row">
                            <span>Registered Companies:</span>
                            <strong>{companyActivity.totalCompanies}</strong>
                        </div>
                        <h4>Top Recruiters</h4>
                        <ul className="top-list">
                            {companyActivity.topRecruiters.map((rec, i) => (
                                <li key={i}>{rec.name} <span className="count">({rec.jobCount} jobs)</span></li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* 5. Reports & Analytics Module */}
            <div className="reports-section glass">
                <div className="section-header">
                    <h3>5️⃣ Reports & Analytics 📊</h3>
                    <button className="btn btn-sm btn-outline" onClick={() => window.print()}>Export PDF</button>
                </div>

                <div className="charts-row">
                    <div className="chart-box">
                        <h4>Growth Trends</h4>
                        <div style={{ height: '300px' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={monthlyActivity}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                                    <XAxis dataKey="month" stroke="#cbd5e1" />
                                    <YAxis stroke="#cbd5e1" />
                                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
                                    <Legend />
                                    <Line type="monotone" dataKey="users" stroke="#38bdf8" activeDot={{ r: 8 }} name="New Users" />
                                    <Line type="monotone" dataKey="jobs" stroke="#818cf8" name="New Jobs" />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        .admin-dashboard { padding-top: 2rem; padding-bottom: 4rem; }
        .admin-header { 
            padding: 2rem; margin-bottom: 3rem; 
            background: rgba(30, 41, 59, 0.7) !important; 
            border-radius: 1.5rem; 
            display: flex; justify-content: space-between; align-items: center;
        }
        .admin-header h1 { margin: 0; font-size: 2rem; }
        .quick-actions { display: flex; gap: 1rem; }
        .quick-btn { 
            padding: 0.5rem 1rem; 
            background: rgba(255,255,255,0.1); 
            border-radius: 0.5rem; color: #fff; text-decoration: none; transition: all 0.2s; 
        }
        .quick-btn:hover { background: var(--primary); }

        .section-title { margin-bottom: 1.5rem; color: #f8fafc; font-size: 1.5rem; border-left: 5px solid var(--primary); padding-left: 1rem; }

        .stats-grid { 
            display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); 
            gap: 1.5rem; margin-bottom: 3rem; 
        }
        .stat-card { 
            padding: 1.5rem; text-align: center; 
            background: rgba(30, 41, 59, 0.6) !important; 
            border: 1px solid rgba(255,255,255,0.1);
        }
        .stat-card .icon { font-size: 2rem; margin-bottom: 0.5rem; }
        .stat-number { font-size: 2.5rem; font-weight: 800; color: #38bdf8; margin: 0.5rem 0; }
        .stat-label { font-size: 0.8rem; color: #94a3b8; }

        .dashboard-grid { 
            display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); 
            gap: 2rem; margin-bottom: 3rem; 
        }
        .dashboard-module { 
            padding: 1.5rem; 
            background: rgba(15, 23, 42, 0.6) !important; 
            border: 1px solid rgba(255,255,255,0.1);
            min-height: 300px;
        }
        .dashboard-module h3 { margin-bottom: 1.5rem; color: #f8fafc; font-size: 1.25rem; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 0.5rem; }
        
        .info-row { display: flex; justify-content: space-between; padding: 0.75rem 0; border-bottom: 1px solid rgba(255,255,255,0.05); color: #cbd5e1; }
        .role-breakdown { display: flex; gap: 1rem; margin-top: 1rem; }
        .role-item { flex: 1; background: rgba(255,255,255,0.05); padding: 1rem; border-radius: 0.5rem; text-align: center; }
        .role-item .label { display: block; font-size: 0.9rem; color: #94a3b8; }
        .role-item .value { font-size: 1.5rem; font-weight: bold; color: #fff; }

        .text-green { color: #22c55e; }
        .text-red { color: #ef4444; }

        .top-list { list-style: none; padding: 0; margin-top: 1rem; }
        .top-list li { padding: 0.5rem 0; color: #cbd5e1; display: flex; justify-content: space-between; }
        .top-list .count { color: #94a3b8; }

        .reports-section { padding: 2rem; margin-bottom: 3rem; background: rgba(15, 23, 42, 0.8) !important; }
        .section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
      `}</style>
        </div>
    );
};

export default AdminDashboard;


